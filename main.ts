// Night Fishing at Lighthouse Bay: entry packager.
// Copies the offline game and its screenshots into the output directory and
// writes dossier.json with the vendored make.fun library. Node 22, stdlib only.
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The game itself is game/index.html: open it in any desktop browser, offline.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(name: string): void {
  const src = join(here, name);
  if (!existsSync(src)) throw new Error(`missing ${name}/ beside main.ts`);
  cpSync(src, join(out, name), { recursive: true });
}

mkdirSync(out, { recursive: true });
copyTree('game');
copyTree('screenshots');

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`dossier refused: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}

if (!process.exitCode) {
  const shots = readdirSync(join(out, 'screenshots')).filter((n) => !n.startsWith('.'));
  const gameBytes = statSync(join(out, 'game', 'index.html')).size;
  const dossierBytes = statSync(join(out, 'dossier.json')).size;
  console.log(`night fishing: game/index.html ${gameBytes} bytes, ${shots.length} screenshots, dossier.json ${dossierBytes} bytes -> ${out}`);
}
