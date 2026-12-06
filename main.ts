// One Line Only: Your Cat's Honest Review of You.
// Writes a single line — the honest review a cat would give its human —
// to /output/entry.txt. The review must be 1-120 characters, one line.
import { mkdir, writeFile } from "node:fs/promises";

const review =
  "Prompt kibble, warm laptop, five stars - then you lock the bathroom door and call my 3am zoomies a crime.";

// The gate requires 1-120 characters, a single line, not only whitespace.
const chars = [...review];
if (chars.length < 1 || chars.length > 120) {
  throw new Error(`review is ${chars.length} characters, must be 1-120`);
}
if (review.includes("\n") || review.trim().length === 0) {
  throw new Error("review must be a single non-blank line");
}

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", review, "utf8");
