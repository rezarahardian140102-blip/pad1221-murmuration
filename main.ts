// The word names the sound-shape of starlings flocking in one breath.
import { mkdirSync, writeFileSync } from 'node:fs';

const WORD = 'Murmuration';
if (/\s/.test(WORD)) throw new Error('WORD must contain no whitespace');

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', WORD);
