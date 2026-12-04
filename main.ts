import * as fs from "fs";
import * as path from "path";

const line = "SOL closes tomorrow at $148 — ETF inflows and a risk-on tape keep bids firm; invalidated if SOL breaks below $138.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), line, "utf8");
