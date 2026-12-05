// Indonesia in One Line — entry 1
// Writes one vivid line promoting Indonesia to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The line pairs a dawn view of Mount Bromo with rendang in a Padang warung,
// then closes by naming the flight itself, so the reader feels the trip is
// close and worth booking.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "Watch sunrise pour gold over Mount Bromo's crater, then eat rendang hot off the wok in a Padang warung — Indonesia is the one place your photos will never do justice to, so book the flight and see it yourself.";

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
chmodSync(outPath, 0o644);
