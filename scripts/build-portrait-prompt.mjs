// Assembles one Codex image prompt for a person's portrait (decisions/portraits-1: half-length with a simple
// scene behind, shown in the biographies index frame and at the head of the biography). Same parts as an event
// plate (build-image-prompt.mjs assemblePrompt), but the subject comes from portraits.json, whose `looks` pins each
// entry's version (no era to pick one from), and the scene from portraits/<person-id>.txt.
// `--set plates` builds a biography plate instead (decisions/portraits-samples: a few biographies get one new scene
// the events never drew): subject from bio-plates.json, scene from bio-plates/<id>.txt, the event plates' base.txt and
// a landscape 1536x1024.
// Usage: node scripts/build-portrait-prompt.mjs <id> [--set portraits|plates] [--style B] [--out <dir>] [--size WxH]
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { superpowersDir } from './superpowers-dir.mjs';
import { CANON_DIR, loadEntries, parseRefs } from './visual-canon.mjs';
import { assemblePrompt, staleRefCopies } from './build-image-prompt.mjs';

const REFS_DIR = path.join(superpowersDir(), 'refs');

/** portraits.json entry → the subject assemblePrompt takes: no era, so every entry's version comes from `looks`. */
export function portraitSubject({ entries, looks = {} }) {
  return { entries, overrides: looks };
}

const SETS = {
  portraits: { file: 'portraits.json', dir: 'portraits', base: 'portrait-base.txt', size: '1024x1536' },
  plates: { file: 'bio-plates.json', dir: 'bio-plates', base: 'base.txt', size: '1536x1024' },
};

function loadParts(baseFile) {
  const dir = path.join(CANON_DIR, 'prompt-parts');
  const read = (n) => readFileSync(path.join(dir, n), 'utf-8').trim();
  const styles = {};
  for (const s of ['A', 'B', 'C']) if (existsSync(path.join(dir, `style-${s}.txt`))) styles[s] = read(`style-${s}.txt`);
  return {
    instructions: read('instructions.txt'),
    // A portrait is not an event plate: its own purpose/composition replaces base.txt.
    base: read(baseFile),
    production: read('production.txt'),
    styles,
    forbidden: read('forbidden.txt'),
  };
}

function main(argv) {
  const [id, ...rest] = argv;
  const opt = (name, fallback) => {
    const i = rest.indexOf(`--${name}`);
    return i >= 0 ? rest[i + 1] : fallback;
  };
  const set = SETS[opt('set', 'portraits')];
  if (!set) throw new Error('--set 只能是 portraits 或 plates');
  const subjects = JSON.parse(readFileSync(path.join(CANON_DIR, set.file), 'utf-8'));
  const p = subjects[id];
  if (!p) throw new Error(`${set.file} 沒有 ${id}`);
  const style = opt('style', 'B');
  const size = opt('size', set.size);
  const out = path.resolve(opt('out', path.join(superpowersDir(), 'image-samples', set.dir, id)));
  const file = `${id}.png`;
  const scene = readFileSync(path.join(CANON_DIR, set.dir, `${id}.txt`), 'utf-8').trim();
  const available = existsSync(REFS_DIR) ? readdirSync(REFS_DIR) : [];
  const refUrls = Object.fromEntries(parseRefs(readFileSync(path.join(CANON_DIR, 'refs.md'), 'utf-8')).map((r) => [r.id, r.url]));
  const { prompt, checklist, refFiles, warnings } = assemblePrompt({
    subject: portraitSubject(p), entries: loadEntries(), parts: loadParts(set.base), scene, style, file, size, available, refUrls,
  });
  for (const w of warnings) console.warn(w);
  mkdirSync(out, { recursive: true });
  for (const f of staleRefCopies(readdirSync(out), refFiles)) rmSync(path.join(out, f));
  for (const f of refFiles) copyFileSync(path.join(REFS_DIR, f), path.join(out, f));
  writeFileSync(path.join(out, 'prompt.txt'), prompt + '\n');
  writeFileSync(path.join(out, 'checklist.md'), checklist);
  console.log(`prompt: ${path.join(out, 'prompt.txt')} (${refFiles.length} reference images)`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
