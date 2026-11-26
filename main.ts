// DompetKeluarga — main.ts (Node 22, standard library only)
// Entry program for the best-household-budget-site bounty. It hands the site
// in: it copies app/ and screenshots/ from beside this file to the output
// directory (/output in the grader, MAKEFUN_OUTPUT_DIR elsewhere) and writes
// /output/dossier.json with buildDossier from vendor/makefun-frontend.ts.
// vendor/makefun-frontend.ts must stay byte-for-byte the kit's copy: the
// scorer rebuilds the dossier with its own copy and compares the two.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Serve the site: node serve.ts  (then open http://localhost:8080)

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer refuses an entry past its caps, so refuse here first with a
// plain message instead of writing a dossier the gate would reject.
const shotDir = join(here, 'screenshots');
const shots = existsSync(shotDir) ? readdirSync(shotDir).filter((f) => !f.startsWith('.')) : [];
if (shots.length < 3 || shots.length > 4) {
  throw new Error(`screenshots/: need 3 or 4 shots, found ${shots.length}`);
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(shotDir)) cpSync(shotDir, join(out, 'screenshots'), { recursive: true });

// Same caps as the scorer's gate: dossier text at most 160 KiB, at most 4
// screenshots of at most 256 KiB each, app/ at most 993 entries / 16 MiB.
const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(out, 'dossier.json'), dossier);
console.log(`DompetKeluarga handed in: ${shots.length} screenshot(s), dossier ${dossier.length} bytes -> ${out}`);
