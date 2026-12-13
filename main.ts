import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const entry = [
  "Velvet Orange & Patchouli Spray (30 ml)",
  "Blood orange 12 drops, bergamot 10, rose 8, jasmine 6, patchouli 10, vetiver 4, white musk 10.",
  "Add the drops to a 30 ml glass spray bottle, top up with perfumer's alcohol, swirl gently, then rest it two weeks in a cool dark drawer.",
  "Sparkling citrus lifts first, rose and jasmine bloom in the middle, and patchouli, vetiver and musk dry down smooth and warm — the same bright-to-earthy arc that makes the original feel polished.",
].join("\n");

const charCount = [...entry].length;
if (charCount < 1 || charCount > 800 || entry.trim().length === 0) {
  throw new Error(`entry gate failed: ${charCount} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
