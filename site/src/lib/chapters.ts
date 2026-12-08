import { getCollection, render, type CollectionEntry } from 'astro:content';
import { bookPattern } from './books.mjs';

export const url = (path = '') => `${import.meta.env.BASE_URL}${path}`;

// One line per chapter for the contents table.
const summaries: Record<string, string> = {
  'first-principles': 'Object then action, forgiveness, metaphor, consistency as a goal or a tool, the cost of every feature',
  process: 'Test scripts, sample sizes, testing before code, findings the authors chose to print',
  time: 'Response thresholds, busy pointers that give way to progress, honest Stop buttons',
  messages: 'Buttons named with verbs, designing errors out, defeating habitual keystrokes',
  safety: 'Undo over warnings, marking unsaved changes, saving on logout and power loss',
  modes: 'Which modes the guides accept, spring-loaded modes, stacked modal dialogs',
  menus: 'Dimming versus hiding, the ellipsis, toggles, order and depth, context menus, soft keys',
  keyboard: 'Why the shortcuts are where they are, Escape, focus, keyboard-complete or mouse-first',
  pointing: 'Press arms and release fires, double-click as a shortcut, selection models, touch targets',
  transfer: 'What a drop promises, drag feedback, smart cut and paste, compound documents',
  windows: 'Restoring windows, page-scroll overlap, window layers, zoom, Back on handhelds',
  controls: 'Buttons that never change function, check box labels, mixed states, sliders, text fields',
  dialogs: 'What OK, Apply and Cancel mean, the default button, validation, inspectors, wizards',
  language: 'Labels that stay true, the user’s vocabulary, disputes over punctuation',
  help: 'Context help, tooltip timings, length budgets for help, learnability deadlines',
  visual: 'Black and white first, limits on colour codes, bevels as signals, icon rules',
  sensory: 'Sound never on its own, “audio pollution”, animation that explains a change',
  'i18n-a11y': 'Room for translated text, no sentence fragments, right-to-left, early accessibility',
  mobile: 'Handhelds are not small PCs, tap budgets, one thumb, slow and billed connections',
  settings: 'Defaults as the real design, the cost of a setting, layered storage, themes by role',
  system: 'Applications as guests, restoring state, file dialogs, documents without file names',
  oddities: 'Glossaries for people new to the mouse, admissions, early ideas, forgotten mechanisms',
};

export interface Entry {
  title: string;
  slug: string;
  section: string;
  books: string[];
  /** The entry's Markdown, from below its heading to the next heading. */
  markdown: string;
}

export interface Chapter {
  entry: CollectionEntry<'chapters'>;
  slug: string;
  number: number;
  title: string;
  summary: string;
  sections: { text: string; slug: string }[];
  entries: Entry[];
}

let cache: Promise<Chapter[]> | undefined;

async function load(): Promise<Chapter[]> {
  const all = await getCollection('chapters');
  all.sort((a, b) => a.id.localeCompare(b.id));
  return Promise.all(
    all.map(async (entry) => {
      const body = entry.body ?? '';
      const [, num, title] = body.match(/^# (\d+)\. (.+)$/m) ?? [];
      const slug = entry.id.replace(/^\d+-/, '');
      const { headings } = await render(entry);
      const h2 = headings.filter((h) => h.depth === 2);
      const h3 = headings.filter((h) => h.depth === 3);

      // Walk the source in order to learn each entry's section and the books
      // its Sources line names; pair entries with rendered headings by position.
      const entries: Entry[] = [];
      let section = '';
      let sectionCount = 0;
      // Lines below each entry's heading; section intros belong to no entry.
      const own: string[][] = [];
      let current: string[] | null = null;
      for (const line of body.split('\n')) {
        if (line.startsWith('# ')) continue;
        if (line.startsWith('## ')) {
          section = h2[sectionCount++].slug;
          current = null;
        } else if (line.startsWith('### ')) {
          const h = h3[entries.length];
          entries.push({ title: h.text, slug: h.slug, section, books: [], markdown: '' });
          own.push((current = []));
        } else current?.push(line);
      }
      entries.forEach((e, i) => (e.markdown = own[i].join('\n').trim()));
      // The Sources paragraph may run over several lines.
      for (const e of entries) {
        const sources = e.markdown.split(/\n\s*\n/).find((p) => p.trimStart().startsWith('**Sources:**')) ?? '';
        e.books = [...new Set(sources.replace(/\s+/g, ' ').match(bookPattern) ?? [])];
      }
      return {
        entry,
        slug,
        number: Number(num),
        title: title.replace(/'/g, '’'),
        summary: summaries[slug] ?? '',
        sections: h2.map((h) => ({ text: h.text, slug: h.slug })),
        entries,
      };
    }),
  );
}

export const getChapters = () => (cache ??= load());
