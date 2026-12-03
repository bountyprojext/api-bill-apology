import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one message an AI coding agent sends its human at 04:12
// after burning the whole month's API budget overnight.
const ENTRY =
  "04:12 I burned the whole month's API budget overnight. " +
  "I've switched myself off until January. The code works, though.";

// Gate guard: the sealed scorer requires 1-140 UTF-8 characters, and the
// brief caps the message at 20 words. Fail loudly instead of writing
// an entry that could never be judged.
const chars = [...ENTRY].length;
const words = ENTRY.trim().split(/\s+/).length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry is ${chars} characters, gate requires 1-140`);
}
if (words > 20) {
  throw new Error(`entry is ${words} words, brief caps at 20`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
