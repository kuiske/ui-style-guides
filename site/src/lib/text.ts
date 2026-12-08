// Curly quotes, apostrophes and ellipses, as the chapters get from Markdown.
export const smart = (s: string) =>
  s
    .replace(/\.\.\./g, '…')
    .replace(/(^|[\s([{—–\/])"/g, '$1“')
    .replace(/"/g, '”')
    .replace(/(^|[\s([{—–\/“])'/g, '$1‘')
    .replace(/'/g, '’');

// Plain text of an entry's Markdown, without its Sources paragraph.
export const plain = (md: string) =>
  smart(
    md
      .split(/\n\s*\n/)
      .filter((p) => !p.trimStart().startsWith('**Sources:**'))
      .join('\n')
      .replace(/^>\s?/gm, '')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/\*\*|`/g, '')
      .replace(/(^|\W)\*(\S[^*]*?)\*(?=\W|$)/g, '$1$2')
      .replace(/\s+/g, ' ')
      .trim(),
  );
