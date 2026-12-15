// main.ts — hands Lantern Harbour in: copies game/ and screenshots/ from
// this repository into the output directory and writes dossier.json there
// with buildDossier from the kit's vendor/makefun-game.ts. Outside the
// grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The output directory itself is never deleted (it may be a bind mount);
// only its contents are emptied, so two runs write identical bytes.

import {
  cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const repoDir = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function emptyDirectory(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

function copyTreeInto(name: string): void {
  const source = join(repoDir, name);
  const target = join(outputDir, name);
  mkdirSync(target, { recursive: true });
  if (existsSync(source)) cpSync(source, target, { recursive: true });
}

// The scorer's caps for this bounty: the dossier text cap shapes the bytes;
// the screenshot and game-tree caps make buildDossier refuse an entry the
// gate would refuse (more than 4 screenshots, one over 256 KiB, a game/
// tree over its file, byte or path limits).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

emptyDirectory(outputDir);
copyTreeInto("game");
copyTreeInto("screenshots");
writeFileSync(join(outputDir, "dossier.json"), buildDossier(outputDir, caps));
console.log("Lantern Harbour handed in: game/, screenshots/ and dossier.json written to " + outputDir);
