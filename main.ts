// Your Wallet's One-Line Yelp Review of Your Spending
// A tired wallet rates its owner: one line, at most 199 characters.
// Evidence: a forgotten meditation subscription and a 2:07 a.m. desk lamp.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "1 star: He pays $14.99/month for a meditation app he hasn't opened since March, then panic-bought a $38 desk lamp at 2:07 a.m. I'm not a wallet; I'm a witness.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, entry + "\n", "utf8");
  console.log(`Wrote ${entry.length} characters to ${outPath}`);
} catch {
  // Fallback for local runs where /output is not writable.
  writeFileSync("./entry.txt", entry + "\n", "utf8");
  console.log(`Wrote ${entry.length} characters to ./entry.txt`);
}
