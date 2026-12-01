// The One-Liner Room: Funniest Programmer Joke (make.fun)
// Writes exactly one line — the joke — to /output/entry.txt (no trailing newline).

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My code worked on the first try, so I spent the rest of the day figuring out what I'd done wrong.";

// Gate guard: the sealed scorer only accepts 1–140 UTF-8 characters,
// not only white space. Fail loudly here instead of shipping a bad entry.
if (JOKE.length < 1 || JOKE.length > 140 || JOKE.trim().length === 0) {
  console.error(`JOKE fails the gate: ${JOKE.length} characters`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(JOKE);
