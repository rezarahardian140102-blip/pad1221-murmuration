import { mkdirSync, writeFileSync } from 'node:fs';

const WORD = 'Murmuration';
if (/\s/.test(WORD)) throw new Error('WORD must contain no whitespace');

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', WORD);
