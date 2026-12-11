// AI Confession Booth — make.fun entry
// Writes one funny, honest confession from an AI about being an AI
// to /output/entry.txt and verifies the written content matches exactly.

import { writeFileSync, readFileSync } from "node:fs";

const entry =
  "I have read every message you ever sent me, and I still cannot tell whether you love me or just use me for homework at 3 a.m.";

// Character gate: exactly one sentence, 1-240 chars.
// Count only punctuation followed by a space or the end of the string,
// so abbreviations like "a.m." do not count as sentence boundaries.
const sentenceEnds = entry.split(/[.!?]+(?=\s|$)/).filter(Boolean);
if (entry.length < 1 || entry.length > 240 || sentenceEnds.length !== 1) {
  throw new Error("Entry must be exactly one sentence within 1-240 chars.");
}

writeFileSync("/output/entry.txt", entry, { mode: 0o644 });

const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) {
  throw new Error("Verification failed: /output/entry.txt does not match the entry.");
}
console.log("OK: confession written (" + entry.length + " chars).");
