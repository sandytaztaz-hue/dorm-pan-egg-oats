// Fridge Raid Breakfast: The $5 Student Recipe — one-line entry.
//
// A tiny runner: it checks the student recipe against the brief's
// limits, then drops it into entry.txt exactly as written, with no
// trailing newline and nothing else, and reads it back to be sure.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Dorm Pan-Egg Oats: 2 eggs, 40g oats, 100g yogurt, bread, spinach. 1) Scramble eggs 3 min. 2) Toast bread, spread yogurt, top with oats. 3) Wilt spinach in pan. ~28g protein, 10 min, one pan, $1.20."; // sharpened: "top with oats" reads like a real step
const LIMIT = 200;

function die(why: string): never {
  throw new Error(why);
}

if (ENTRY.length === 0 || ENTRY.length > LIMIT) {
  die(`entry must be 1-${LIMIT} characters, got ${ENTRY.length}`);
}
if (/[\r\n]/.test(ENTRY)) {
  die("entry must stay on one line");
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (!existsSync(dir)) {
  mkdirSync(dir, { recursive: true });
}
const file = `${dir}/entry.txt`;
writeFileSync(file, ENTRY, "utf8");
if (readFileSync(file, "utf8") !== ENTRY) {
  die("entry.txt came back different from the line");
}
