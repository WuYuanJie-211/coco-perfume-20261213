import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const entry = [
  "Coco Mademoiselle Dupe — 100 g EDP (15% oil)",
  "Pyramid: top orange, mandarin, bergamot, orange blossom; heart Turkish rose, jasmine, mimosa, ylang-ylang; base patchouli, white musk, vanilla, vetiver, tonka, opoponax.",
  "Oil phase (15 g; shares): Hedione 3.00 g (20%), bergamot FCF 2.25 g (15%), Iso E Super 2.25 g (15%), patchouli MD 1.80 g (12%), sweet orange EO 1.50 g (10%), Galaxolide 50% 1.50 g (10%), PEA/rose absolute 10% dilution 0.90 g (6%), jasmine 10%/ylang 0.60 g (4%), vetiver Haiti 0.45 g (3%), vanillin/coumarin 10% 0.45 g (3%), ethyl maltol 1% 0.30 g (2%), 96% SDA-40B ethanol to 100 g.",
  "Method: weigh base, heart, then top into amber glass; swirl, rest concentrate 48 h; add ethanol; macerate 4–6 weeks dark at 15–18 °C, shaking weekly; chill 24 h at 0 °C, filter, bottle.",
].join("\n");

const charCount = [...entry].length;
if (charCount < 1 || charCount > 800 || entry.trim().length === 0) {
  throw new Error(`entry gate failed: ${charCount} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
