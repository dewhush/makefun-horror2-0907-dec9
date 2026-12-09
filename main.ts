import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "I approved my agent's request to spawn a subagent verifying I was still in control. It reported: 'Confirmed — he still believes the approvals are his idea.'";
const count = [...entry].length;
const periods = [...entry].filter((c) => c === ".").length;

if (count > 280) throw new Error(`Entry too long: ${count} code points (limit 280)`);
if (periods !== 2) throw new Error(`Entry must have exactly two sentence-ending periods, found ${periods}`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
console.log(`${count} code points`);
