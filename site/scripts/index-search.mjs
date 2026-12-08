// Builds the Pagefind search index after `astro build`.
//
// Every chapter entry and every find from the reading becomes its own record,
// so short finds and chapter entries are ranked on equal terms, and each
// result links straight to its entry or flash card.
import * as pagefind from 'pagefind';
import { readFileSync, rmSync } from 'node:fs';
import { books } from '../src/lib/books.mjs';

const dist = new URL('../dist/', import.meta.url);
// Record URLs are relative to the site root: in the browser, Pagefind puts
// the folder it is served from (the site's base path) in front of them.

const entriesFile = new URL('entries.json', dist);
const { chapters, entries } = JSON.parse(readFileSync(entriesFile, 'utf8'));
const finds = JSON.parse(readFileSync(new URL('finds.json', dist), 'utf8'));
const chapterName = new Map(chapters.map((c) => [c.slug, `${c.number}. ${c.title}`]));

const { index, errors } = await pagefind.createIndex({});
if (!index) throw new Error(errors.join('\n'));

const add = async (record) => {
  const { errors } = await index.addCustomRecord({ language: 'en', ...record });
  if (errors.length) throw new Error(errors.join('\n'));
};

for (const e of entries) {
  await add({
    url: `${e.c}/#${e.s}`,
    content: e.x,
    meta: { title: e.t, chapter: chapterName.get(e.c), books: e.b.join(',') },
    filters: { type: ['entry'], chapter: [chapterName.get(e.c)], guide: e.b.map((i) => books[i].short) },
  });
}
for (const f of finds) {
  await add({
    url: `cards/?card=${f.i}`,
    content: [f.g, f.q, f.w].join(' '),
    meta: { title: f.t, chapter: chapterName.get(f.c) ?? '', books: String(f.b), page: f.p },
    filters: { type: ['find'], chapter: [chapterName.get(f.c) ?? ''], guide: [books[f.b].short] },
  });
}

const written = await index.writeFiles({ outputPath: new URL('pagefind', dist).pathname });
if (written.errors.length) throw new Error(written.errors.join('\n'));
await pagefind.close();

// The entries were only needed for indexing.
rmSync(entriesFile);
console.log(`Search index: ${entries.length} chapter entries and ${finds.length} finds.`);
