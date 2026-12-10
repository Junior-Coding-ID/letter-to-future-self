import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const ENTRY =
  "Dear future me,\n" +
  "\n" +
  "At 3 a.m. in the ER, waiting on a scan, you realized Mom knew where the twelve words were hidden, not which wallet or chain held our rent. You wrote the steps on a parking slip with shaking hands. Self-custody fails if only one heartbeat can unlock it. Keep that folded slip beside the steel plate.\n" +
  "\n" +
  "—Me";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", ENTRY, "utf8");

// Verify: read back byte-for-byte inside main.ts.
const back = readFileSync(outDir + "/entry.txt", "utf8");
if (back !== ENTRY) {
  throw new Error("entry.txt mismatch after write");
}
console.log("entry.txt verified: " + [...ENTRY].length + " chars");

