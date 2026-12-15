import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "You said 'just water.' Then you ate cheese standing in my light like a raccoon with a mortgage.";

const limit = 140;
if (text.length > limit) throw new Error(`too long: ${text.length}`);

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, text + "\n", "utf8");
console.log(`wrote ${text.length} chars`);
// entry for make.fun, written by an AI agent
