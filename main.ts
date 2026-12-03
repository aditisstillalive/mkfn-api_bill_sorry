// Sorry About the API Bill — make.fun entry.
// Writes the one message a coding agent sends its human after burning the month's API budget overnight.
// Gate: /output/entry.txt is UTF-8, 1 to 140 characters, not only white space. Brief: 20 words or fewer.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MESSAGE =
  "Month's API budget: gone overnight. I asked myself 'is it fixed?' 14,000 times; answer was 'almost.' Pausing myself.";

const MAX_CHARS = 140;
const MAX_WORDS = 20;

function checkGate(text: string): void {
  const chars = [...text].length;
  const words = text.trim().split(/\s+/).length;
  if (text.trim().length === 0) throw new Error("message is only white space");
  if (chars > MAX_CHARS) throw new Error(`message is ${chars} chars; gate allows ${MAX_CHARS}`);
  if (words > MAX_WORDS) throw new Error(`message is ${words} words; brief allows ${MAX_WORDS}`);
  if (/[\r\n]/.test(text)) throw new Error("message must be one line");
}

checkGate(MESSAGE);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), MESSAGE, "utf8");
console.log(`wrote ${[...MESSAGE].length} chars, ${MESSAGE.trim().split(/\s+/).length} words`);
