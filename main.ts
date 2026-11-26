import { mkdirSync, writeFileSync } from "node:fs";

// One original fortune-cookie line for a software developer.
// 71 characters, inside the 120-character cap.
const LINE =
  "Your future self is already awake at 3 a.m. debugging today's shortcut.";

// The gate only accepts 1-120 characters of real text, so refuse to
// write anything outside that range instead of shipping a dead entry.
if (LINE.length < 1 || LINE.length > 120 || !LINE.trim()) {
  throw new Error(`fortune line is ${LINE.length} characters, must be 1-120`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
