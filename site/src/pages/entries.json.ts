// The chapter entries as plain text. Read by scripts/index-search.mjs after
// the build to make the search index, then removed from the output.
import { getChapters } from '../lib/chapters';
import { books } from '../lib/books.mjs';
import { plain } from '../lib/text';

export async function GET() {
  const index = new Map(books.map((b, i) => [b.short, i]));
  const chapters = await getChapters();
  const data = {
    chapters: chapters.map((c) => ({ slug: c.slug, title: c.title, number: c.number })),
    entries: chapters.flatMap((c) =>
      c.entries.map((e) => ({
        c: c.slug,
        s: e.slug,
        t: e.title,
        x: plain(e.markdown),
        b: e.books.map((short) => index.get(short)),
      })),
    ),
  };
  return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } });
}
