// Moves translations from packages/core/src/locale/<tag>/ to the locale
// sources, without touching the translated text:
//
//   node tooling/locales/migrate.mjs [--copy] [--dry-run] [--from=<dir>] [<tag>...]
//
// Each family gets its `LocalePack` type, and a meta.json is created. A
// source that passes `npm run locales:check` starts as `needs-review`; one
// with missing or invalid texts starts as `draft`, so it has no public pack.
// It can run again after more files were added or fixed: finished files are
// skipped and a `draft` that passes becomes `needs-review`. A file that
// already exists with other content is an error, never overwritten. `--copy`
// keeps the originals, `--dry-run` writes nothing.
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, rmdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { loadRegistry, loadSource, sourceProblems } from './check.mjs';
import { kindOf, sourceDir, sourceTag } from './resolve.mjs';
import { familiesOf, readSources, sourcesRoot } from './sources.mjs';

const root = new URL('../../', import.meta.url).pathname;
const TYPE_IMPORT = "import type { LocalePack } from '../../locale-pack.js';\n";

/** A source file with its families typed; `english` lists the families of the English file. */
export function annotate(text, kind, english) {
  let out = text.replace(/^export const (\w+)(\s*:[^=]+)? =/gm, (_, family) => {
    if (!english.includes(family)) throw new Error(`${family} is not a family of the English file`);
    return `export const ${family}: ${kind === 'delta' ? `Partial<LocalePack['${family}']>` : `LocalePack['${family}']`} =`;
  });
  // Type imports from another file of the same directory stay valid; anything else does not.
  for (const [line, spec] of text.matchAll(/^(?:import|export)\b[^\n;]*\bfrom\s*'([^']+)'.*$/gm)) {
    if (line === TYPE_IMPORT.trim()) continue;
    if (!/^(?:import|export) type\b/.test(line) || !/^\.\/[\w-]+\.js$/.test(spec)) throw new Error(`unsupported import: ${line}`);
  }
  if (!out.includes(TYPE_IMPORT)) {
    // After the leading comment.
    const header = out.match(/^(?:\/\/[^\n]*\n)*\n?/)[0];
    out = `${header}${TYPE_IMPORT}${out.startsWith('\n', header.length) ? '' : '\n'}${out.slice(header.length)}`;
  }
  return out;
}

const args = process.argv.slice(2);
const copy = args.includes('--copy');
const dryRun = args.includes('--dry-run');
const from = resolve(args.find((a) => a.startsWith('--from='))?.slice('--from='.length) ?? join(root, 'packages/core/src/locale'));
const wanted = args.filter((a) => !a.startsWith('--'));

const all = existsSync(from) ? readdirSync(from, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name) : [];
const names = wanted.length ? wanted : all;
const english = readSources().find((s) => s.tag === 'en');
const errors = [];
const touched = new Set();
for (const name of names) {
  const tag = sourceTag(name);
  const dir = sourceDir(tag);
  const target = join(sourcesRoot, dir);
  touched.add(dir);
  if (!all.includes(name)) continue; // Already moved: only its status is checked again.
  if (tag === 'en' || tag === 'zh-Hant') {
    errors.push(`${name}: its source is already in ${target}; apply the change there by hand`);
    continue;
  }
  if (kindOf(tag) === 'inherit') {
    errors.push(`${name}: inherits its text and takes no source`);
    continue;
  }
  for (const [file] of Object.entries(familiesOf(join(from, name)))) {
    const input = join(from, name, `${file}.ts`);
    const output = join(target, `${file}.ts`);
    try {
      if (!english.families[file]) throw new Error('no such English file');
      const text = annotate(readFileSync(input, 'utf8'), kindOf(tag), english.families[file]);
      if (existsSync(output) && readFileSync(output, 'utf8') !== text) throw new Error(`${output} exists with other content`);
      console.log(`${name}/${file}.ts -> ${output.replace(root, '')}`);
      if (dryRun) continue;
      mkdirSync(target, { recursive: true });
      writeFileSync(output, text);
      if (!copy) rmSync(input);
    } catch (error) {
      errors.push(`${name}/${file}.ts: ${error.message}`);
    }
  }
  if (!dryRun && !copy && !readdirSync(join(from, name)).length) rmdirSync(join(from, name));
}

if (!dryRun) {
  const registry = await loadRegistry();
  const englishCatalog = await loadSource(english);
  for (const dir of touched) {
    const path = join(sourcesRoot, dir);
    if (!existsSync(path) || dir === 'en') continue;
    const file = join(path, 'meta.json');
    const meta = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : { tag: sourceTag(dir), status: 'draft', review: [] };
    const source = { path, tag: meta.tag, kind: kindOf(meta.tag), meta, families: familiesOf(path) };
    if (meta.status === 'draft') {
      const problems = sourceProblems({ ...source, catalog: await loadSource(source), english: englishCatalog, registry });
      if (!problems.length) meta.status = 'needs-review';
      console.log(`${dir}: ${meta.status}${problems.length ? ` (${problems.length} problems: npm run locales:check -- ${dir})` : ''}`);
      writeFileSync(file, `${JSON.stringify(meta, null, 2)}\n`);
    }
  }
}
for (const e of errors) console.error(`error: ${e}`);
if (errors.length) process.exit(1);
