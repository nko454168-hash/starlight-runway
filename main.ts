// Starlight Runway hand-in program.
//
// The grader runs this file twice in a fresh Node 22 container. The
// repository sits read-only beside it and /output is the only writable
// place, so the job is small and must be deterministic: mirror the game
// and its screenshots into the output folder, then let the vendored
// make.fun library describe them in dossier.json for the judge.
//
// For a local rehearsal, point MAKEFUN_OUTPUT_DIR at a scratch folder:
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError } from "./vendor/makefun-game.ts";
import type { DossierCaps } from "./vendor/makefun-game.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate limits for this bounty. The text budget shapes the dossier bytes;
// the rest simply mirror what the scorer accepts, so an entry that would
// be refused there is refused here first, with a readable message.
const limits: DossierCaps = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 262_144 },
  game_max_files: 993,
  game_max_bytes: 50_331_648,
  game_path_max_bytes: 1_000,
};

function mirror(folder: string): void {
  mkdirSync(join(destination, folder), { recursive: true });
  cpSync(join(repoRoot, folder), join(destination, folder), {
    recursive: true,
  });
}

mkdirSync(destination, { recursive: true });
mirror("game");
mirror("screenshots");

try {
  const dossier = buildDossier(destination, limits);
  writeFileSync(join(destination, "dossier.json"), dossier);
  console.log(`dossier.json written (${dossier.length} bytes)`);
} catch (error) {
  if (!(error instanceof DossierError)) throw error;
  console.error(`entry refused: ${error.message}`);
  process.exitCode = 1;
}
