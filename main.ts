// Night Fishing at Lighthouse Bay - entry program.
// Copies the playable game and its screenshots into /output and
// writes dossier.json exactly as the bounty's scorer rebuilds it.

import { cpSync, mkdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(out, { recursive: true });
for (const part of ["game", "screenshots"]) {
  const target = join(out, part);
  rmSync(target, { recursive: true, force: true });
  cpSync(join(here, part), target, { recursive: true });
}

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(out, "dossier.json"), dossier);

const gameBytes = statSync(join(out, "game", "index.html")).size;
const shotCount = 4; // cover, reeling, catch card, fish dex
console.log(
  "handed in: game/index.html (" + gameBytes + " bytes), " + shotCount +
    " screenshots, dossier.json (" + dossier.length + " bytes)",
);
