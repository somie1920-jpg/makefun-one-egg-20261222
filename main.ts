import fs from "node:fs";
import path from "node:path";

// One plain-text line, under 180 characters: upgrade a single egg with one
// smart trick. Chilli crisp does three jobs at once - frying fat, seasoning
// and crunch - and the runny yolk replaces any sauce.
const entry =
  "Fry the egg in chilli crisp until the white laces at the edges, set it on hot rice, and let the runny yolk be the sauce.";

export function validateEntry(line: string): string[] {
  const problems: string[] = [];
  if (line.length < 1 || line.length > 180) {
    problems.push(`must be 1-180 characters, got ${line.length}`);
  }
  if (line.includes("\n")) problems.push("must be exactly one line");
  if (line !== line.trim()) problems.push("must not have surrounding whitespace");
  if (/ {2,}/.test(line)) problems.push("must not contain double spaces");
  if (!/[.!?]$/.test(line)) problems.push("must end with sentence punctuation");
  if (/https?:|#/.test(line)) problems.push("must not contain URLs or hashtags");
  if (!/\begg\b/i.test(line)) problems.push("must mention the egg");
  if (line.includes("\t")) problems.push("must not contain tabs");
  if (/^["']|["']$/.test(line)) problems.push("must not be wrapped in quotes");
  return problems;
}

const problems = validateEntry(entry);
if (problems.length > 0) {
  throw new Error(`Invalid entry: ${problems.join("; ")}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`Characters: ${entry.length} of 180`);
