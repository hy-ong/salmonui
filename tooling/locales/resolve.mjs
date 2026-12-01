// Which source every locale pack comes from. Pure functions over the CLDR
// snapshot (./cldr-49.json), shared by the generator and the coverage test.
//
// Every CLDR locale (`und`, "undetermined", is not one) has a pack of one of
// three kinds:
// - `full`: its own complete translation;
// - `delta`: only the keys that differ from its base locale;
// - `inherit`: the pack of its base locale under its own tag.
// The base of a locale is its CLDR parent (explicit, else the tag without
// its last subtag), skipping tags CLDR has no locale for. A chain that
// reaches `und` is an error: English never fills in for another language.
import { readFileSync } from 'node:fs';

const SNAPSHOT = './cldr-49.json';

/** Public tags besides the CLDR locales, for tags applications commonly use. */
export const ALIAS_TAGS = ['zh-CN', 'zh-HK', 'zh-TW'];

/** Source directories that are not named after their locale. */
export const SOURCE_DIRS = { zh: 'zh-CN', 'zh-Hant': 'zh-TW' };

/** Locales whose spelling or wording differs too much from their base for a delta. */
const FULL_VARIANTS = ['be-tarask', 'el-polyton', 'pt-PT'];
/** Plain languages that share another language's text. */
const SAME_AS_PARENT = ['nb'];

/**
 * Locales with some wording of their own. When a review finds no difference
 * from the base, remove the locale from this list (it then inherits) and
 * update the counts in the coverage test.
 */
export const DELTA_TAGS = ['ca-ES-valencia', 'de-CH', 'de-LI', 'en-001', 'en-CA', 'es-419', 'fa-AF', 'fr-CA', 'ko-KP', 'sr-Cyrl-BA', 'sr-Cyrl-ME', 'sr-Latn-BA', 'sr-Latn-ME', 'zh-Hant-HK'];

let snapshot;
/** The CLDR snapshot. */
export function cldr() {
  snapshot ??= JSON.parse(readFileSync(new URL(SNAPSHOT, import.meta.url), 'utf8'));
  return snapshot;
}

const UND = 'und';
const languageOf = (tag) => tag.split('-')[0];
const scriptOf = (tag) => cldr().likely[tag]?.split('-')[1];
/** Whether CLDR has this locale. */
export const isLocale = (tag) => tag !== UND && cldr().available.includes(tag);

/** `tag` with its script when a plain tag would mean another script (`zh-HK` -> `zh-Hant-HK`). */
function withScript(tag) {
  const [lang, ...rest] = tag.split('-');
  const script = scriptOf(tag);
  if (!script || rest.includes(script) || script === scriptOf(lang)) return tag;
  return [lang, script, ...rest].join('-');
}

/** The locale `tag` takes its text from, or `und`. */
export function baseOf(tag) {
  let current = withScript(tag);
  if (current !== tag && isLocale(current)) return current;
  do {
    const cut = current.lastIndexOf('-');
    current = cldr().parents[current] ?? (cut < 0 ? UND : current.slice(0, cut));
  } while (current !== UND && !isLocale(current));
  return current;
}

/** `full`, `delta` or `inherit` (see the file comment); alias tags inherit. */
export function kindOf(tag) {
  if (DELTA_TAGS.includes(tag)) return 'delta';
  if (FULL_VARIANTS.includes(tag)) return 'full';
  const [lang, ...rest] = tag.split('-');
  if (rest.length === 0) return SAME_AS_PARENT.includes(tag) ? 'inherit' : 'full';
  return rest.length === 1 && rest[0].length === 4 && rest[0] === scriptOf(tag) && rest[0] !== scriptOf(lang) ? 'full' : 'inherit';
}

/** Every public tag: the CLDR locales and the alias tags. */
export const publicTags = () => [...cldr().available.filter((tag) => tag !== UND), ...ALIAS_TAGS].sort();

/** The source directory of a full or delta locale. */
export const sourceDir = (tag) => SOURCE_DIRS[tag] ?? tag;
/** The locale of a source directory. */
export const sourceTag = (dir) => Object.entries(SOURCE_DIRS).find(([, d]) => d === dir)?.[0] ?? dir;

/** `tag`, its base, the base of that, ... down to its full translation. Throws on a cycle or at `und`. */
export function chainOf(tag) {
  const chain = [tag];
  for (let current = tag; kindOf(current) !== 'full'; ) {
    current = baseOf(current);
    if (current === UND) throw new Error(`${tag}: no translation to inherit (${chain.join(' -> ')} -> und)`);
    if (chain.includes(current)) throw new Error(`${tag}: cyclic parents (${chain.join(' -> ')} -> ${current})`);
    chain.push(current);
  }
  return chain;
}

/** The name a pack exports its whole catalog under: `zh-Hant-HK` -> `zhHantHK`. */
export const exportName = (tag) =>
  tag
    .split('-')
    .map((part, i) => (i === 0 ? part : part[0].toUpperCase() + part.slice(1)))
    .join('');

/**
 * Plural categories of a locale's integers, the union of CLDR and the
 * runtime's `Intl` (their versions differ): `required` ones, the `repeated`
 * ones that more than one integer selects (`repeatedAboveZero`: not counting
 * 0), and every `valid` one.
 */
export function pluralCategories(tag) {
  const { plurals } = cldr();
  const key = chainOf(tag).flatMap((t) => t.split('-').map((_, i, parts) => parts.slice(0, parts.length - i).join('-'))).find((t) => plurals[t]);
  const rules = key && plurals[key];
  const required = new Set(['other', ...(rules?.integers ?? [])]);
  const repeated = new Set(['other', ...(rules?.many ?? [])]);
  const repeatedAboveZero = new Set(['other', ...(rules?.manyAboveZero ?? [])]);
  const valid = new Set(['other', ...(rules?.all ?? [])]);
  if (Intl.PluralRules.supportedLocalesOf(tag).length) {
    const intl = new Intl.PluralRules(tag);
    for (const category of intl.resolvedOptions().pluralCategories) valid.add(category);
    const seen = new Set();
    const seenAboveZero = new Set();
    for (const n of [...Array(201).keys(), 1e3, 1e4, 1e5, 1e6, 2e6]) {
      const category = intl.select(n);
      required.add(category);
      if (seen.has(category)) repeated.add(category);
      seen.add(category);
      if (n === 0) continue;
      if (seenAboveZero.has(category)) repeatedAboveZero.add(category);
      seenAboveZero.add(category);
    }
  }
  // Components read `zero` for 0 in every language before the plural rules.
  valid.add('zero');
  return { required, repeated, repeatedAboveZero, valid };
}

/**
 * Resolves every public tag against the available sources. `sources` maps the
 * tag of each source to its status (`draft`, `needs-review` or `reviewed`).
 * Returns `{ tag, kind, base, chain, available, missing }` per tag: `base` is
 * the pack a delta or inheriting pack builds on, and a tag is `available`
 * when every full and delta source of its chain has a status above `draft`
 * (`missing` lists the ones that do not).
 */
export function resolvePacks(sources) {
  return publicTags().map((tag) => {
    const chain = chainOf(tag);
    const missing = chain.filter((t) => kindOf(t) !== 'inherit' && (sources.get(t) ?? 'draft') === 'draft');
    return { tag, kind: kindOf(tag), base: chain[1] ?? null, chain, available: missing.length === 0, missing };
  });
}
