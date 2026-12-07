import { bookByShort, bookPattern } from './books.mjs';

// Marks each "**Sources:** …" paragraph and links the book names in it to
// that book's page, so a reader can go from any entry to everything else the
// same guide says.
export function sourcesPlugin({ base }) {
  return {
    name: 'guide-sources',
    element: {
      filter: ['p'],
      visit(node, ctx) {
        const [first, ...rest] = node.children ?? [];
        if (first?.type !== 'element' || first.tagName !== 'strong') return;
        if (ctx.textContent(first).trim() !== 'Sources:') return;
        const children = [first];
        for (const child of rest) {
          if (child.type !== 'text') {
            children.push(child);
            continue;
          }
          let last = 0;
          for (const m of child.value.matchAll(bookPattern)) {
            if (m.index > last) children.push({ type: 'text', value: child.value.slice(last, m.index) });
            const book = bookByShort.get(m[0]);
            children.push({
              type: 'element',
              tagName: 'a',
              properties: { href: `${base}books/${book.slug}/`, className: ['book', `fam-${book.family}`] },
              children: [{ type: 'text', value: m[0] }],
            });
            last = m.index + m[0].length;
          }
          if (last < child.value.length) children.push({ type: 'text', value: child.value.slice(last) });
        }
        return { ...node, properties: { ...node.properties, className: ['sources'] }, children };
      },
    },
  };
}

// The layout prints each chapter's title and number itself.
export const dropTitlePlugin = {
  name: 'drop-chapter-title',
  element: {
    filter: ['h1'],
    visit(node, ctx) {
      ctx.removeNode(node);
    },
  },
};

// Sets the "Disagreement:" prefix of an entry title apart, so these entries
// can be picked out while scanning a chapter.
export const disagreementLabelPlugin = {
  name: 'disagreement-label',
  element: {
    filter: ['h3'],
    visit(node) {
      const [first, ...rest] = node.children ?? [];
      if (first?.type !== 'text' || !first.value.startsWith('Disagreement:')) return;
      return {
        ...node,
        children: [
          { type: 'element', tagName: 'span', properties: { className: ['label'] }, children: [{ type: 'text', value: 'Disagreement:' }] },
          { type: 'text', value: first.value.slice('Disagreement:'.length) },
          ...rest,
        ],
      };
    },
  },
};

const textOf = (n) => (n.type === 'text' ? n.value : (n.children ?? []).map(textOf).join(''));

// Quotations: tags each blockquote with the family of the guide it quotes,
// and wraps its opening quotation marks so CSS can hang them in the margin
// and the letters line up with the text edge. (CSS `hanging-punctuation`
// alone works only in Safari.)
export const quotesPlugin = {
  name: 'quotes',
  element: {
    filter: ['blockquote'],
    visit(node) {
      const children = node.children ?? [];
      const pIndex = children.findIndex((c) => c.type === 'element' && c.tagName === 'p');
      if (pIndex < 0) return;
      // The guide quoted is the last one named in the attribution.
      const cited = [...textOf(node).matchAll(bookPattern)].at(-1);
      const family = cited ? bookByShort.get(cited[0]).family : undefined;
      const className = family ? [`fam-${family}`] : undefined;
      const p = children[pIndex];
      const [first, ...rest] = p.children ?? [];
      const marks = first?.type === 'text' ? first.value.match(/^[“‘"']+/)?.[0] : undefined;
      if (!marks) return className ? { ...node, properties: { ...node.properties, className } } : undefined;
      const hang = {
        type: 'element',
        tagName: 'span',
        properties: { className: ['hang', `hang-${marks.length}`] },
        children: [{ type: 'text', value: marks }],
      };
      const newP = { ...p, children: [hang, { type: 'text', value: first.value.slice(marks.length) }, ...rest] };
      return { ...node, properties: { ...node.properties, className }, children: children.map((c, i) => (i === pIndex ? newP : c)) };
    },
  },
};
