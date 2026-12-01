// Checks the locale sources (packages/locales/src/sources/) against English.
// Node runs the TypeScript sources directly: no build is needed.
//
//   node tooling/locales/check.mjs [--same] [<dir>...]
//   node tooling/locales/check.mjs --english
//
// Without a directory it checks every source that is not a `draft`; a named
// one is always checked. `--same` also lists the texts that equal the English
// ones. `--english` compares the English source with the built-in text of the
// components instead (requires `npm run build`). The coverage test
// (tooling/checks/tests/locale-coverage.test.mjs) runs the same functions.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { pathToFileURL } from 'node:url';
import { pluralCategories } from './resolve.mjs';
import {
  BUILT_FUNCTIONS,
  INLINE_CODE,
  INLINE_FILES,
  NEVER_ZERO,
  NO_COUNT,
  NO_EXACT_ONE,
  ONE_MEANS_ONE,
  OPTIONAL_PLACEHOLDERS,
  OPTIONAL_SENTENCES,
  ORDINAL_WEEKDAYS,
  PER_COMPONENT,
  REPLACEMENTS,
  SAMPLES,
  SENTENCES,
} from './rules.mjs';
import { fileProblems, readSources } from './sources.mjs';

const root = new URL('../../', import.meta.url).pathname;
const registryDir = join(root, 'tooling/checks/tests/locale-registry');

/** The registered families: name -> its entry of locale-registry/<package>.mjs and that package. */
export async function loadRegistry() {
  const families = new Map();
  for (const name of readdirSync(registryDir).filter((n) => n.endsWith('.mjs')).sort()) {
    const entries = (await import(pathToFileURL(join(registryDir, name)).href)).default;
    for (const [family, spec] of Object.entries(entries)) {
      if (families.has(family)) throw new Error(`locale family "${family}" is registered twice (${name})`);
      families.set(family, { ...spec, pkg: name.slice(0, -4) });
    }
  }
  return families;
}

/** The families of a source: name -> text object. */
export async function loadSource({ path, families }) {
  const out = {};
  for (const file of Object.keys(families)) Object.assign(out, await import(pathToFileURL(join(path, `${file}.ts`)).href));
  return out;
}

const isObject = (value) => typeof value === 'object' && value !== null;
const placeholders = (text) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]);
/** A message as plural forms. */
const formsOf = (message) => (typeof message === 'string' ? { other: message } : message);
const samplesOf = (id, categories) =>
  (SAMPLES[id] ?? []).flatMap((s) => (s.plural ? [...categories.valid].map((c) => ({ ...s, args: [...s.args, c], has: categories.repeated.has(c) ? s.has : [] })) : [s]));

/**
 * Problems of one message (a string or plural forms). `names`: the
 * placeholders `other` needs; `allowed`: the ones any form may use (null:
 * any); `empty`: the text may be `''` (but not a plural form).
 */
function messageProblems(id, message, { names, allowed, plural, categories, empty, exactOne }) {
  const problems = [];
  if (typeof message !== 'string' && !(plural && isObject(message))) return [`${id}: must be a string${plural ? ' or plural forms' : ''}`];
  const optional = OPTIONAL_PLACEHOLDERS.filter((o) => o.key.test(id)).flatMap((o) => o.names);
  const oneMeansOne = ONE_MEANS_ONE.has(id.split('.')[0]);
  const replacements = REPLACEMENTS[id] ?? {};
  const complete = (label, text) => {
    const used = placeholders(text).flatMap((name) => [name, ...(replacements[name] ?? [])]);
    for (const name of names) if (!optional.includes(name) && !used.includes(name)) problems.push(`${label}: {${name}} is missing`);
  };
  const repeated = NEVER_ZERO.has(id) || oneMeansOne ? categories.repeatedAboveZero : categories.repeated;
  if (typeof message === 'object') {
    // `{ other }` alone marks an English text without plural forms that takes them in other languages.
    const required = NO_COUNT.has(id) || (categories.english && Object.keys(message).length === 1) ? ['other'] : categories.required;
    for (const category of required) if (!(category in message)) problems.push(`${id}: plural form "${category}" is missing`);
  }
  for (const [form, text] of Object.entries(formsOf(message))) {
    const label = typeof message === 'string' ? id : `${id} (${form})`;
    if (form === '=1' && !exactOne) problems.push(`${label}: the component has its own plural formatter, which does not support "=1"`);
    if (form !== '=1' && !categories.valid.has(form) && !(form === 'one' && oneMeansOne)) problems.push(`${label}: not a plural category of the language`);
    if (typeof text !== 'string') {
      problems.push(`${label}: must be a string`);
      continue;
    }
    if (!text.trim() && !(empty && typeof message === 'string')) problems.push(`${label}: empty`);
    for (const name of placeholders(text)) if (allowed && !allowed.includes(name) && !(name in replacements)) problems.push(`${label}: {${name}} is not a placeholder of this text`);
    // A form that several numbers select says which one it is. `=1` is
    // optional and used for exactly 1, so it may spell the number out.
    if (repeated.has(form) && !(empty && !text.trim())) complete(label, text);
  }
  return problems;
}

function functionProblems(id, fn, english, categories) {
  if (typeof fn !== 'function') return [`${id}: must be a function`];
  const problems = [];
  if (fn.length > english.length) problems.push(`${id}: takes ${fn.length} arguments, English takes ${english.length}`);
  if (!SAMPLES[id]) problems.push(`${id}: add sample arguments to SAMPLES in tooling/locales/rules.mjs`);
  for (const { args, has = [] } of samplesOf(id, categories)) {
    const call = `${id}(${args.map((a) => JSON.stringify(a)).join(', ')})`;
    let text;
    try {
      text = fn(...args);
    } catch (error) {
      problems.push(`${call}: ${error.message}`);
      continue;
    }
    if (typeof text !== 'string' || !text.trim()) problems.push(`${call}: must return text`);
    else if (/undefined|NaN|\[object/.test(text)) problems.push(`${call}: returns "${text}"`);
    else for (const part of has) if (!text.includes(part)) problems.push(`${call}: "${text}" does not contain "${part}"`);
  }
  return problems;
}

/** Problems of one family text: `value` against the `english` value of the key. */
function textProblems(id, value, english, categories, { empty, exactOne }) {
  if (typeof english === 'function') return functionProblems(id, value, english, categories);
  if (id in PER_COMPONENT) {
    const names = PER_COMPONENT[id].placeholders;
    return messageProblems(id, value, { names, allowed: names, plural: false, categories });
  }
  const sentences = SENTENCES[id];
  if (sentences && isObject(value) && ('withLane' in value || 'withoutLane' in value)) {
    const problems = Object.keys(value).filter((key) => !(key in sentences)).map((key) => `${id}.${key}: not a sentence of this text`);
    for (const [key, names] of Object.entries(sentences)) {
      if (!(key in value)) problems.push(`${id}.${key}: missing`);
      else problems.push(...messageProblems(id, value[key], { names, allowed: names, plural: true, categories, exactOne }).map((p) => p.replace(id, `${id}.${key}`)));
    }
    return problems;
  }
  if (typeof english !== 'string' && !(isObject(english) && typeof english.other === 'string')) return [`${id}: the English value is neither a text, plural forms nor a function`];
  if (OPTIONAL_SENTENCES[id]) {
    const names = OPTIONAL_SENTENCES[id];
    return messageProblems(id, value, { names, allowed: names, plural: true, categories, empty, exactOne });
  }
  const forms = formsOf(english);
  // A text that English leaves empty (registry `empty`) shows no placeholders to compare.
  const allowed = empty && !forms.other ? null : Object.values(forms).flatMap(placeholders);
  return messageProblems(id, value, { names: placeholders(forms.other), allowed, plural: isObject(english), categories, empty, exactOne });
}

/** The ordinals by weekday: none, or all seven with six phrases each. */
function ordinalProblems(own) {
  const days = ORDINAL_WEEKDAYS.filter((key) => typeof own[key] === 'string');
  const filled = days.filter((key) => own[key].trim());
  if (!filled.length) return [];
  return days.flatMap((key) => {
    const phrases = own[key].split('|');
    if (!filled.includes(key)) return [`recurrenceEditor.${key}: empty, but ${filled.join(', ')} ${filled.length > 1 ? 'are' : 'is'} not: fill all seven days or none`];
    if (phrases.length !== 6 || phrases.some((phrase) => !phrase.trim())) return [`recurrenceEditor.${key}: needs six phrases separated by "|" (first to fifth, last), has ${phrases.filter((phrase) => phrase.trim()).length}`];
    return [];
  });
}

/**
 * Problems of a source against English: families, keys, value types,
 * placeholders, plural forms, functions and frozen families. A delta may
 * leave families and keys out.
 */
export function sourceProblems({ tag, kind, meta, catalog, english, registry }) {
  const problems = [];
  const categories = { ...pluralCategories(tag), english: tag === 'en' };
  for (const family of Object.keys(catalog)) if (!(family in english)) problems.push(`${family}: not a family`);
  for (const [family, texts] of Object.entries(english)) {
    const own = catalog[family];
    if (!own) {
      if (kind === 'full') problems.push(`${family}: missing, with the keys ${Object.keys(texts).join(', ')}`);
      continue;
    }
    if (!Object.isFrozen(own)) problems.push(`${family}: not frozen`);
    const spec = registry.get(family);
    const exactOne = !NO_EXACT_ONE.families.includes(family) && !NO_EXACT_ONE.packages.includes(spec?.pkg);
    for (const key of Object.keys(own)) if (!(key in texts)) problems.push(`${family}.${key}: not an English key`);
    for (const [key, text] of Object.entries(texts)) {
      const id = `${family}.${key}`;
      if (!(key in own)) {
        if (kind === 'full') problems.push(`${id}: missing`);
      } else if (tag !== 'en' || !(id in PER_COMPONENT)) problems.push(...textProblems(id, own[key], text, categories, { empty: spec?.empty?.includes(key), exactOne }));
      else if (own[key] !== undefined) problems.push(`${id}: the English pack leaves this text to the components`);
    }
    if (family === 'recurrenceEditor') problems.push(...ordinalProblems(own));
  }
  // Review state.
  for (const id of meta.review ?? []) {
    const [family, key] = id.split('.');
    if (!english[family] || !(key in english[family])) problems.push(`meta.json: "${id}" is not a key`);
  }
  if (meta.status === 'reviewed') {
    if (meta.review.length) problems.push('meta.json: a reviewed source has nothing left to review');
    if (!meta.reviewer || !/^\d{4}-\d{2}-\d{2}$/.test(meta.reviewed ?? '')) problems.push('meta.json: a reviewed source names its "reviewer" and the "reviewed" date (YYYY-MM-DD)');
    const hash = englishHash(english);
    if (meta.english !== hash) problems.push(`meta.json: the English text changed since the review (now "english": "${hash}"); review again or set "needs-review"`);
  }
  return problems;
}

/** Texts of a source that equal the English ones (names, or texts nobody translated). */
export const sameTexts = (catalog, english) =>
  Object.entries(catalog).flatMap(([family, texts]) =>
    Object.entries(texts)
      .filter(([key, value]) => typeof value !== 'function' && value !== undefined && isDeepStrictEqual(formsOf(value), formsOf(english[family]?.[key] ?? '')))
      .map(([key, value]) => `${family}.${key}: ${JSON.stringify(value)}`),
  );

/** Identifies the English text a review was made against (functions by what they return for their samples). */
export function englishHash(english) {
  const categories = pluralCategories('en');
  const text = Object.keys(english).sort().map((family) => [
    family,
    Object.keys(english[family]).sort().map((key) => {
      const value = english[family][key];
      return [key, typeof value === 'function' ? samplesOf(`${family}.${key}`, categories).map((s) => value(...s.args)) : (value ?? null)];
    }),
  ]);
  return createHash('sha256').update(JSON.stringify(text)).digest('hex').slice(0, 16);
}

/** Reads a source file or every source file of a directory. */
function readCode(path) {
  if (!statSync(path).isDirectory()) return /\.tsx?$/.test(path) ? readFileSync(path, 'utf8') : '';
  return readdirSync(path).map((name) => readCode(join(path, name))).join('\n');
}

const unquote = (text) => text.replace(/\\(.)/g, (_, c) => (c === 'n' ? '\n' : c));

/**
 * Where the English source differs from the built-in English text of the
 * components: the defaults objects of the registry (compared after the
 * build, functions by their samples) and, for keys without one, the inline
 * text in the component sources.
 */
export async function englishProblems(english, registry) {
  const problems = [];
  const categories = pluralCategories('en');
  const differs = (id, own, expected) => {
    if (typeof expected !== 'function' || typeof own !== 'function') {
      if (typeof expected === typeof own || (typeof expected !== 'function' && typeof own !== 'function')) {
        if (!isDeepStrictEqual(formsOf(own), formsOf(expected))) problems.push(`${id}: ${JSON.stringify(own)}, but the component has ${JSON.stringify(expected)}`);
      } else problems.push(`${id}: ${typeof own}, but the component has a ${typeof expected}`);
      return;
    }
    const samples = samplesOf(id, categories);
    if (!samples.length) problems.push(`${id}: add sample arguments to SAMPLES in tooling/locales/rules.mjs`);
    for (const { args } of samples) if (own(...args) !== expected(...args)) problems.push(`${id}: returns "${own(...args)}", but the component returns "${expected(...args)}"`);
  };
  for (const [family, spec] of registry) {
    const own = english[family];
    if (!own) {
      problems.push(`${family}: missing`);
      continue;
    }
    const keys = new Set();
    for (const { module, export: name, prefix = '', omit = [] } of spec.defaults ?? []) {
      const value = (await import(pathToFileURL(join(root, module)).href))[name];
      if (!isObject(value)) throw new Error(`${module} has no object export ${name}`);
      for (const [key, text] of Object.entries(value)) {
        if (omit.includes(key)) continue;
        const full = prefix ? `${prefix}${key[0].toUpperCase()}${key.slice(1)}` : key;
        if (keys.has(full)) continue;
        keys.add(full);
        if (!(full in own)) problems.push(`${family}.${full}: missing, the component has ${typeof text === 'function' ? text : JSON.stringify(text)}`);
        else differs(`${family}.${full}`, own[full], text);
      }
    }
    const src = join(root, 'packages', spec.pkg, 'src');
    let code;
    for (const key of spec.keys ?? []) {
      const id = `${family}.${key}`;
      if (keys.has(key)) continue;
      keys.add(key);
      if (!(key in own)) {
        problems.push(`${id}: missing`);
        continue;
      }
      code ??= INLINE_FILES[family] ? INLINE_FILES[family].map((f) => readCode(join(src, f))).join('\n') : readCode(src);
      const rule = INLINE_CODE[id];
      if (rule) {
        if (!code.includes(rule.code)) problems.push(`${id}: the component no longer has ${rule.code}; update the English text and INLINE_CODE in tooling/locales/rules.mjs`);
        if (rule.english) differs(id, own[key], rule.english(key));
        continue;
      }
      if (typeof own[key] === 'function') {
        const built = BUILT_FUNCTIONS[key];
        if (built) differs(id, own[key], (await import(pathToFileURL(join(root, built.module)).href))[built.export]);
        else problems.push(`${id}: add its code to INLINE_CODE in tooling/locales/rules.mjs`);
        continue;
      }
      // `fail('key', 'text')` (the barcode encoders): every call, so that a second wording shows.
      const failures = [...new Set([...code.matchAll(new RegExp(`\\bfail\\('${key}', '((?:[^'\\\\]|\\\\.)*)'`, 'g'))].map((m) => unquote(m[1])))];
      if (failures.length) {
        const expected = PER_COMPONENT[id]?.english ?? [formsOf(own[key]).other];
        if (!isDeepStrictEqual([...failures].sort(), [...expected].sort())) problems.push(`${id}: the components have ${JSON.stringify(failures)}, expected ${JSON.stringify(expected)}`);
        continue;
      }
      // `key ?? 'text'` and `key: 'text'`.
      const inline = [...code.matchAll(new RegExp(`\\b${key}\\s*(?:\\?\\?|\\|\\||:)\\s*'((?:[^'\\\\]|\\\\.)*)'`, 'g'))].map((m) => unquote(m[1]));
      if (!inline.some((text) => isDeepStrictEqual(formsOf(own[key]), { other: text }))) {
        problems.push(`${id}: ${JSON.stringify(own[key])}, but the component has ${inline.length ? inline.map((t) => JSON.stringify(t)).join(' or ') : 'no such inline text (see INLINE_FILES and INLINE_CODE in tooling/locales/rules.mjs)'}`);
      }
    }
    for (const key of Object.keys(own)) if (!keys.has(key)) problems.push(`${family}.${key}: the component has no such key`);
  }
  for (const family of Object.keys(english)) if (!registry.has(family)) problems.push(`${family}: not a registered family`);
  return problems;
}

async function main(args) {
  const dirs = args.filter((a) => !a.startsWith('--')).map((a) => a.replace(/\/$/, '').split('/').pop());
  const sources = readSources();
  const registry = await loadRegistry();
  const englishSource = sources.find((s) => s.tag === 'en');
  const english = await loadSource(englishSource);
  const print = (name, problems) => {
    console.log(`${name}: ${problems.length ? `${problems.length} problems` : 'OK'}`);
    for (const p of problems) console.log(`  ${p}`);
    if (problems.length) process.exitCode = 1;
  };
  if (args.includes('--english')) return print('en against the components', await englishProblems(english, registry));
  for (const dir of dirs) if (!sources.some((s) => s.dir === dir)) print(dir, ['no such source directory']);
  for (const source of sources) {
    if (dirs.length ? !dirs.includes(source.dir) : source.meta.status === 'draft') continue;
    const catalog = await loadSource(source);
    print(source.dir, [...source.problems, ...fileProblems(source, englishSource), ...sourceProblems({ ...source, catalog, english, registry })]);
    if (args.includes('--same') && source.tag !== 'en') for (const same of sameTexts(catalog, english)) console.log(`  same as English: ${same}`);
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) await main(process.argv.slice(2));
