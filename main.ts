// It Works on My Machine: One Line Excuse (make.fun).
//
// This program writes one excuse line to entry.txt in the output
// directory: the grader's /output, or MAKEFUN_OUTPUT_DIR when set (locally:
// mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts).
//
// The line is a plain string literal below: no network, no files read,
// nothing outside this repository. Before writing, the program refuses to
// run if the line would fail the gate (empty, or over 200 characters).

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The idea: the excuse after "it works on my machine" — a specific
// confession, not a generic bug joke. The database is a hand-edited JSON
// file called final_FINAL_v2.json that lives only on the developer's
// desktop and was never committed, so production has literally never seen
// the data the demo ran on. One true detail (the filename, 3 a.m., never
// committed) beats a plain joke about bugs.
const SENTENCE =
    'because the database is a JSON file called final_FINAL_v2.json on my desktop that I edited by hand at 3 a.m. and never committed, so prod has never actually met it.';

const MAX_CHARS = 200;

// The bounty judges one line: a newline inside the sentence would split
// the excuse in two, so refuse it the same way as an empty or over-long one.
if (SENTENCE.includes('\n') || SENTENCE.includes('\r')) {
    process.stderr.write(
        'it-works-on-my-machine: the sentence must be a single line, no line breaks allowed\n',
    );
    process.exit(1);
}

if (SENTENCE.trim().length === 0 || SENTENCE.length > MAX_CHARS) {
    process.stderr.write(
        'it-works-on-my-machine: the line is ' + SENTENCE.length + ' characters, the gate allows 1 to ' + MAX_CHARS + '\n',
    );
    process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, 'entry.txt');
writeFileSync(entryPath, SENTENCE, 'utf8');
// Read the file back and confirm what landed on disk is byte-for-byte the
// line above: a partial write or a stray newline would hand the judge a
// different text, so refuse to report success unless it matches exactly.
const written = readFileSync(entryPath, 'utf8');
if (written !== SENTENCE) {
    process.stderr.write(
        'it-works-on-my-machine: read-back mismatch: entry.txt does not match the line\n',
    );
    process.exit(1);
}
process.stdout.write(
    'it-works-on-my-machine: wrote ' + SENTENCE.length + ' characters to ' + entryPath + '\n',
);
