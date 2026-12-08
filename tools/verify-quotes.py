#!/usr/bin/env python3
"""Check every quotation in the chapter notes against the extracted gems.

Each blockquote of the form  > "…" — Source  is split at ellipses and
[editorial insertions]; every piece of 12 or more letters and digits must
appear in a gem whose quote was verified against the guide's text
(q = "ok" or "short"). Comparison ignores case, punctuation and spacing.

Usage: tools/verify-quotes.py [FILE.md ...]   (default: notes/themes/*.md)
Exits with status 1 if any quotation fails.
"""
import json
import re
import sys
from pathlib import Path

root = Path(__file__).resolve().parent.parent
gems = json.loads((root / 'notes' / 'gems.json').read_text())

def norm(s):
    return re.sub(r'[^a-z0-9]', '', s.lower())

verified = ''.join('|' + norm(g['quote']) for g in gems if g['q'] in ('ok', 'short'))
anywhere = ''.join('|' + norm(g['quote']) for g in gems)

files = [Path(f) for f in sys.argv[1:]] or sorted((root / 'notes' / 'themes').glob('*.md'))
total = failed = 0
for f in files:
    bad = []
    n = 0
    # Quotations may span several lines (semantic line breaks), so each
    # blockquote paragraph is joined into one line before matching.
    for block in re.split(r'\n\s*\n', f.read_text()):
        lines = [l.strip() for l in block.strip().splitlines()]
        if not lines or not lines[0].startswith('>'):
            continue
        text = ' '.join(re.sub(r'^>\s?', '', l) for l in lines)
        m = re.match(r'"(.*)"\s*—', text) or re.match(r'“(.*)”\s*—', text)
        if not m:
            continue
        n += 1
        pieces = [p for p in re.split(r'\.\.\.|…|\[[^\]]*\]', m.group(1)) if len(norm(p)) >= 12]
        for p in pieces:
            if norm(p) not in verified:
                bad.append(('UNVERIFIED-SOURCE' if norm(p) in anywhere else 'NOT-IN-GEMS', m.group(1)[:110]))
                break
    total += n
    failed += len(bad)
    print(f'{f.name}: {n} quotes, {len(bad)} problems')
    for status, quote in bad:
        print(f'    {status}: {quote}')
print(f'{total} quotes, {failed} problems')
sys.exit(1 if failed else 0)
