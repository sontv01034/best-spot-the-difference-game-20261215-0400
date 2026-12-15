// Lantern Harbor hand-in program (Node 22, standard library only).
// Copies this repository's game/ and screenshots/ into /output — or
// MAKEFUN_OUTPUT_DIR outside the grader — and writes dossier.json
// with the vendored make.fun library, byte for byte as the gate
// rebuilds it. Running it twice writes identical bytes.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Clear the output directory's contents, never the directory itself:
// /output is the grader's mount point and must stay in place.
mkdirSync(out, { recursive: true });
for (const entry of readdirSync(out)) {
  rmSync(join(out, entry), { recursive: true, force: true });
}

cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The scorer's own caps, so a local run refuses exactly what the
// gate would refuse (screenshot count/size, game file count/size,
// path length) and shapes the dossier text to the same 160 KiB.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
console.log(`dossier.json written to ${join(out, "dossier.json")}`);
