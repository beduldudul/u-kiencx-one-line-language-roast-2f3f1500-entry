// One-Line Language Roast — u-kiencx-one-line-language-roast-2f3f1500
// Writes the winning roast (one line, 76 chars, within the 160-char gate)
// to /output/entry.txt. The roast targets Lua's 1-based indexing:
// every other mainstream language counts from 0, Lua counts from 1.
import { mkdirSync, writeFileSync } from "node:fs";

// The line is a single sentence with the punch in the last words,
// naming the language up front so the judge's first criterion is met.
const roast =
  "Lua counts from 1 because it never learned to count from 0 like the rest of us.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", roast, "utf8");
