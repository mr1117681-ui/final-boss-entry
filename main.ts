// final-boss-entry: writes the chosen final boss name to entry.txt.
// The name was picked for spoken weight, memorability and menace:
// an invented name plus a short epithet, and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOSS_NAME = "Karghul the Unmade";

// Fail loudly rather than writing an entry the gate would refuse.
if (BOSS_NAME.length < 1 || BOSS_NAME.length > 60 || BOSS_NAME.trim().length === 0) {
  throw new Error(`boss name must be 1-60 non-blank characters, got ${BOSS_NAME.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), BOSS_NAME, "utf8");
