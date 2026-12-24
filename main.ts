// Emberfall Vale — hand-in program.
//
// The game itself is the static page under game/ (one self-contained
// index.html: canvas open world, no network, no libraries). This program
// copies game/ and screenshots/ next to itself into the output directory
// (/output in the grader, MAKEFUN_OUTPUT_DIR when run locally) and writes
// dossier.json there using the vendored make.fun library, so the judge
// reads exactly the summary the scorer rebuilds.
//
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const root = dirname(fileURLToPath(import.meta.url));
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's ceilings for this bounty: the dossier text budget plus the
// screenshot and game-tree limits an entry is refused for crossing.
const limits: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyInto(name: string): void {
  const from = join(root, name);
  if (!existsSync(from)) {
    throw new Error(`missing ${name}/ beside main.ts — nothing to hand in`);
  }
  cpSync(from, join(destination, name), { recursive: true });
}

mkdirSync(destination, { recursive: true });
copyInto('game');
copyInto('screenshots');

try {
  const dossier = buildDossier(destination, limits);
  writeFileSync(join(destination, 'dossier.json'), dossier);
  console.log(`Emberfall Vale handed in: game/, screenshots/ and dossier.json (${dossier.length} bytes) in ${destination}`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`dossier refused: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
