// Rebuilds the CLDR snapshot (./cldr-<major>.json) that the locale pack
// generator reads, and the copy of its license (./LICENSE-cldr). Builds never
// download CLDR: fetch the `cldr-core` tarball yourself, unpack it and run
//
//   node tooling/locales/update-cldr.mjs <unpacked package directory> <tarball>
//
// The tarball is only read for its integrity hash. After an update to another
// major version, point `SNAPSHOT` in ./resolve.mjs at the new file and review
// the counts in tooling/checks/tests/locale-coverage.test.mjs.
import { createHash } from 'node:crypto';
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ALIAS_TAGS } from './resolve.mjs';

const [dir, tarball] = process.argv.slice(2);
if (!dir || !tarball) {
  console.error('usage: node tooling/locales/update-cldr.mjs <unpacked cldr-core directory> <cldr-core tarball>');
  process.exit(1);
}
const read = (file) => JSON.parse(readFileSync(join(dir, file), 'utf8'));
const sorted = (entries) => Object.fromEntries([...entries].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)));

const { version } = read('package.json');
const available = read('availableLocales.json').availableLocales.full;
const coverage = read('coverageLevels.json').effectiveCoverageLevels;
const parents = read('supplemental/parentLocales.json').supplemental.parentLocales.parentLocale;
const likelySubtags = read('supplemental/likelySubtags.json').supplemental.likelySubtags;
const languageAlias = read('supplemental/aliases.json').supplemental.metadata.alias.languageAlias;
const cardinal = read('supplemental/plurals.json').supplemental['plurals-type-cardinal'];
const { scriptMetadata } = read('scriptMetadata.json');

/** `zh-HK` -> `zh-Hant-HK` (the "add likely subtags" operation; variants are kept out). */
function maximize(tag) {
  const [lang, ...rest] = tag.split('-');
  const script = rest.find((s) => /^[A-Z][a-z]{3}$/.test(s));
  const region = rest.find((s) => /^([A-Z]{2}|\d{3})$/.test(s));
  const key = [[lang, script, region], [lang, region], [lang, script], [lang]].map((parts) => parts.filter(Boolean).join('-')).find((k) => likelySubtags[k]);
  if (!key) throw new Error(`no likely subtags for ${tag}`);
  const [likelyLang, likelyScript, likelyRegion] = likelySubtags[key].split('-');
  return [lang === 'und' ? likelyLang : lang, script ?? likelyScript, region ?? likelyRegion].join('-');
}

// Plural categories by language: `integers` are the ones a whole number can
// select, `many` those of them that more than one whole number selects (so
// their text cannot spell the number out), `manyAboveZero` the same without
// 0, `all` every category.
function pluralsOf(rules) {
  const all = [];
  const integers = [];
  const many = [];
  const manyAboveZero = [];
  for (const [rule, text] of Object.entries(rules)) {
    const category = rule.replace('pluralRule-count-', '');
    all.push(category);
    const samples = text.match(/@integer ([^@]*)/)?.[1].trim();
    // `1c6` samples are compact notation, not whole numbers.
    const plain = samples?.split(/,\s*/).filter((s) => !s.includes('c') && s !== '…') ?? [];
    if (plain.length) integers.push(category);
    const endless = plain.length > 0 && samples.includes('…');
    const values = plain.flatMap((s) => {
      const [from, to = from] = s.split('~').map(Number);
      return Array.from({ length: Math.min(to - from + 1, 3) }, (_, i) => from + i);
    });
    if (endless || values.length > 1) many.push(category);
    if (endless || values.filter((n) => n > 0).length > 1) manyAboveZero.push(category);
  }
  return { all, integers, many, manyAboveZero };
}

const major = version.split('.')[0];
const snapshot = {
  package: 'cldr-core',
  version,
  integrity: `sha512-${createHash('sha512').update(readFileSync(tarball)).digest('base64')}`,
  available,
  coverage: sorted(available.map((tag) => [tag, coverage[tag] ?? 'undetermined'])),
  parents: sorted(Object.entries(parents)),
  // The tags with their likely script and region.
  likely: sorted([...available.filter((tag) => tag !== 'und'), ...ALIAS_TAGS].map((tag) => [tag, maximize(tag)])),
  // Former codes of languages with a pack, for the documentation.
  aliases: sorted(['iw', 'in', 'tl', 'sh', 'mo', 'ji', 'jw'].map((tag) => [tag, languageAlias[tag]._replacement])),
  rtl: available.filter((tag) => tag !== 'und' && scriptMetadata[maximize(tag).split('-')[1]]?.rtl === 'YES'),
  plurals: sorted(Object.entries(cardinal).map(([lang, rules]) => [lang, pluralsOf(rules)])),
};

// One line per entry keeps the diff of an update readable.
const lines = Object.entries(snapshot).map(([key, value]) => {
  if (typeof value !== 'object') return `  ${JSON.stringify(key)}: ${JSON.stringify(value)}`;
  const items = Array.isArray(value) ? value.map((v) => JSON.stringify(v)) : Object.entries(value).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`);
  const [open, close] = Array.isArray(value) ? '[]' : '{}';
  return `  ${JSON.stringify(key)}: ${open}\n${items.map((i) => `    ${i}`).join(',\n')}\n  ${close}`;
});
const here = new URL('./', import.meta.url).pathname;
writeFileSync(join(here, `cldr-${major}.json`), `{\n${lines.join(',\n')}\n}\n`);
copyFileSync(join(dir, 'LICENSE'), join(here, 'LICENSE-cldr'));
console.log(`cldr-${major}.json: CLDR ${version}, ${available.length} locales`);
