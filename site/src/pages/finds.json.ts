// All 2,748 finds from the reading, in a compact form for the search page.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { books } from '../lib/books.mjs';

interface Gem {
  short: string; title: string; gist: string; quote: string; why: string;
  where: string; kind: string; theme: string; q: string; id: number;
}

// Theme keys from the reading that differ from chapter slugs.
const chapterOf: Record<string, string> = { philosophy: 'first-principles', i18n_a11y: 'i18n-a11y' };

// Curly quotes, apostrophes and ellipses, as the chapters get from Markdown.
const smart = (s: string) =>
  s
    .replace(/\.\.\./g, '…')
    .replace(/(^|[\s([{—–\/])"/g, '$1“')
    .replace(/"/g, '”')
    .replace(/(^|[\s([{—–\/“])'/g, '$1‘')
    .replace(/'/g, '’');

export function GET() {
  const gems: Gem[] = JSON.parse(readFileSync(resolve(process.cwd(), '../notes/gems.json'), 'utf8'));
  const index = new Map(books.map((b, i) => [b.short, i]));
  const rows = gems
    .map((g) => ({
      i: g.id,
      t: smart(g.title),
      g: smart(g.gist),
      // Only quotations checked against the guide's text are shown as quotations.
      q: ['ok', 'short'].includes(g.q) && g.quote.trim() ? smart(g.quote.trim()) : '',
      w: smart(g.why),
      p: g.where.replace(/^PDF /, '').replace(/(\d)-(\d)/g, '$1–$2'),
      b: index.get(g.short),
      c: chapterOf[g.theme] ?? g.theme,
      k: g.kind,
    }))
    .sort((a, b) => books[a.b!].year - books[b.b!].year || a.b! - b.b! || a.i - b.i);
  return new Response(JSON.stringify(rows), { headers: { 'Content-Type': 'application/json' } });
}
