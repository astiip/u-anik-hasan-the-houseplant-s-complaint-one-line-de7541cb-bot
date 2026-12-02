// A houseplant's one-line complaint, after a week without water.
//
// The plant has been counting the days. By day seven it has stopped
// asking nicely: it has started turning the neglect itself into fuel,
// and it threatens to report the owner to the succulents next door.
// The whole message is one fixed line, written exactly as drafted,
// straight into /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// when run locally). Before writing anything, the program checks the
// line against the contest limits — 1 to 140 characters, at most 20
// words, a single line, clean UTF-8 — and refuses to write a line
// that breaks any of them.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The complaint, exactly as chosen — 89 characters, 13 words.
const COMPLAINT =
  "Day 7. I've started photosynthesizing resentment. Water me or I'm telling the succulents.";

const MAX_CHARS = 140;
const MAX_WORDS = 20;

function countWords(line: string): number {
  return line.trim().split(/\s+/).filter((w) => w.length > 0).length;
}

function checkLine(line: string): void {
  if (line.trim() === '') {
    throw new Error('refusing to write a blank entry');
  }
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`line is ${line.length} chars, limit is 1-${MAX_CHARS}`);
  }
  if (line.includes('\n') || line.includes('\r')) {
    throw new Error('entry has to stay on one line');
  }
  const words = countWords(line);
  if (words > MAX_WORDS) {
    throw new Error(`line has ${words} words, limit is ${MAX_WORDS}`);
  }
  if (Buffer.from(line, 'utf8').toString('utf8') !== line) {
    throw new Error('entry is not clean UTF-8 text');
  }
}

checkLine(COMPLAINT);
mkdirSync(OUT_DIR, { recursive: true });
const entryFile = join(OUT_DIR, 'entry.txt');
writeFileSync(entryFile, COMPLAINT, 'utf8');

// Second gate, on the bytes that actually landed on disk: read the
// file back and make sure it holds exactly the line that passed the
// checks. If anything got mangled on the way out, fail loudly instead
// of submitting a broken entry.
const onDisk = readFileSync(entryFile, 'utf8');
if (onDisk !== COMPLAINT) {
  throw new Error('entry.txt on disk does not match the checked line');
}
checkLine(onDisk);
