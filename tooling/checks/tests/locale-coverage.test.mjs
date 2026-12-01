// Locale coverage. Every component family that reads a `LocaleProvider`
// catalog entry (`useLocaleText('<family>', ...)` in packages/*/src) is
// registered in ./locale-registry/<package>.mjs; the English source of
// @salmonui/locales equals the built-in English text of the components; every
// other source matches English in keys, value types, placeholders and plural
// forms (tooling/locales/check.mjs); and the built packs are exactly the ones
// the rules of tooling/locales/resolve.mjs allow. The English source is the
// only list of keys. Requires `npm run build`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { englishProblems, loadRegistry, loadSource, sourceProblems } from '../../locales/check.mjs';
import { generatePacks } from '../../locales/generate.mjs';
import { ALIAS_TAGS, chainOf, cldr, exportName, kindOf, publicTags, resolvePacks } from '../../locales/resolve.mjs';
import { readSources } from '../../locales/sources.mjs';
import { importGraph } from '../lib.mjs';

const root = new URL('../../../', import.meta.url).pathname;
const sources = readSources();
const registry = await loadRegistry();
const english = await loadSource(sources.find((s) => s.tag === 'en'));

function sourceFiles(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) out.push(...sourceFiles(path));
    else if (/\.(ts|tsx)$/.test(name) && !name.endsWith('.d.ts')) out.push(path);
  }
  return out;
}

/** Family names the sources read: `useLocaleText('pager', ...)` or `use(LocaleContext)?.('pager', ...)`. */
function familiesInSource() {
  const found = new Map();
  for (const pkg of readdirSync(join(root, 'packages'))) {
    const src = join(root, 'packages', pkg, 'src');
    try {
      statSync(src);
    } catch {
      continue;
    }
    for (const file of sourceFiles(src)) {
      const text = readFileSync(file, 'utf8');
      // The hook, or the context read it wraps (`use(LocaleContext)?.('message', ...)`).
      for (const m of text.matchAll(/(?:useLocaleText(?:<[^>]*>)?\(|use\(LocaleContext\)\?\.\()\s*'([A-Za-z0-9]+)'/g)) found.set(m[1], file.replace(root, ''));
    }
  }
  return found;
}

test('every family a component reads is registered with its English text', () => {
  const used = familiesInSource();
  const missing = [...used.keys()].filter((f) => !registry.has(f)).map((f) => `${f} (read in ${used.get(f)})`);
  assert.deepEqual(missing, [], 'register these families in tooling/checks/tests/locale-registry/');
  const unused = [...registry.keys()].filter((f) => !used.has(f) && !registry.get(f).indirect);
  assert.deepEqual(unused, [], 'registered families no component reads (mark `indirect: true` when another family reads them)');
});

test('the English source equals the built-in text of the components', async () => {
  assert.deepEqual(await englishProblems(english, registry), [], 'update packages/locales/src/sources/en/ (npm run locales:english)');
});

test('every source matches English', async () => {
  const problems = [];
  for (const source of sources) {
    problems.push(...source.problems.map((p) => `${source.dir}: ${p}`));
    if (source.meta.status === 'draft') continue;
    problems.push(...sourceProblems({ ...source, catalog: await loadSource(source), english, registry }).map((p) => `${source.dir}: ${p}`));
  }
  assert.deepEqual(problems, []);
});

test('the checks find wrong texts, placeholders, plural forms and review states', () => {
  const text = { f: { plain: 'Remove {name}', many: { one: '1 row', other: '{count} rows' } }, tagGroup: { remove: (label) => `Remove ${label}` } };
  const good = { f: { plain: 'X {name}', many: { one: '{count} a', few: '{count} b', many: '{count} c', other: '{count} d' } }, tagGroup: { remove: (label) => `X ${label}` } };
  const check = (tag, family = {}, meta = { status: 'needs-review', review: [] }, more = {}) => {
    const catalog = Object.fromEntries(Object.entries({ ...good, f: { ...good.f, ...family }, ...more }).map(([name, value]) => [name, Object.freeze({ ...value })]));
    return sourceProblems({ tag, kind: kindOf(tag), meta, catalog, english: text, registry: new Map() });
  };
  assert.deepEqual(check('ru'), []);
  assert.deepEqual(check('ru', { many: '{count} d' }), [], 'a plain text is fine for every number');
  // `=1` is optional, may spell the number out, and replaces no category.
  assert.deepEqual(check('ru', { many: { ...good.f.many, '=1': 'one' } }), []);
  assert.deepEqual(check('ja', { many: { '=1': 'one', other: '{count} d' } }), []);
  assert.deepEqual(check('de', { many: { '=1': 'one', other: '{count} d' } }), ['f.many: plural form "one" is missing']);
  assert.deepEqual(check('ru', { many: { ...good.f.many, '=1': '{total}' } }), ['f.many (=1): {total} is not a placeholder of this text']);
  // Russian uses `one` for 21 too, Czech `many` for fractions only; the Vietnamese `one` (0 and 1) is in CLDR 49.
  assert.deepEqual(check('ru', { many: { ...good.f.many, one: '1 a' } }), ['f.many (one): {count} is missing']);
  assert.deepEqual(check('cs', { many: { one: '1 a', few: '{count} b', many: '{count} c', other: '{count} d' } }), []);
  assert.deepEqual(check('vi', { many: { one: '1 a', other: '{count} d' } }), ['f.many (one): {count} is missing']);
  assert.deepEqual(check('ja', { many: { one: '1 a', other: '{count} d' } }), ['f.many (one): not a plural category of the language']);
  // No plural data for the language: `other` only.
  assert.deepEqual(check('quc', { many: { other: '{count} d' } }), []);
  assert.deepEqual(check('ru', { plain: 'X {nam}', extra: 'x' }), ['f.extra: not an English key', 'f.plain: {nam} is not a placeholder of this text', 'f.plain: {name} is missing']);
  assert.deepEqual(check('ru', { plain: { other: 'X {name}' } }), ['f.plain: must be a string']);
  assert.deepEqual(check('ru', {}, undefined, { tagGroup: { remove: () => 'X' } }), ['tagGroup.remove("Blue"): "X" does not contain "Blue"']);
  assert.deepEqual(check('ru', {}, { status: 'reviewed', review: ['f.none'] }).length, 4);

  assert.deepEqual(sourceProblems({ tag: 'de', kind: 'full', meta: {}, catalog: {}, english: text, registry: new Map() }), ['f: missing, with the keys plain, many', 'tagGroup: missing, with the keys remove']);

  // One text of a real family, against its English text.
  const one = (tag, id, value) => {
    const [family, key] = id.split('.');
    return sourceProblems({ tag, kind: 'full', meta: {}, catalog: { [family]: Object.freeze({ [key]: value }) }, english: { [family]: { [key]: english[family][key] } }, registry });
  };
  // Families with their own formatter have no `=1`.
  for (const id of ['dataGrid.selectedCount', 'pager.pagerItems', 'listbox.resultCount', 'heatMap.rows']) {
    assert.deepEqual(one('ja', id, { '=1': 'x', other: '{count}' }), [`${id} (=1): the component has its own plural formatter, which does not support "=1"`]);
  }
  // Each form may use other placeholders of the text.
  assert.deepEqual(one('ru', 'gantt.conflictMessage', { '=1': '{task} {predecessor}', one: '{count}', few: '{count}', many: '{count}', other: '{count}' }), []);
  assert.deepEqual(one('ru', 'treeView.moved', { '=1': '{label}', one: '{count}', few: '{count}', many: '{count}', other: '{count}' }), []);
  assert.deepEqual(one('fr', 'treeView.moved', { one: '{label}', many: '{count}', other: '{count}' }), []);
  assert.deepEqual(one('de', 'queryBuilder.summaryRule', '{field} {operatorLabel} {value}'), []);
  assert.deepEqual(one('de', 'queryBuilder.summaryRule', '{field} {value}'), ['queryBuilder.summaryRule: {operator} is missing']);
  // Recurrence: `one` is exactly 1 only where it covers no other number above 0.
  const days = (many) => ({ one: 'Every day', ...many, other: '{interval}' });
  assert.deepEqual(['ja', 'fa'].flatMap((tag) => one(tag, 'recurrenceEditor.daily', days())), []);
  assert.deepEqual(one('ru', 'recurrenceEditor.daily', days({ few: '{interval}', many: '{interval}' })), ['recurrenceEditor.daily (one): {interval} is missing']);
  // Texts of the registry's `empty` list may be '', never an empty plural form.
  for (const id of ['pager.pageLabel', 'recurrenceEditor.yearlyOnDate']) assert.deepEqual(one('zh', id, ''), []);
  assert.deepEqual(one('zh', 'recurrenceEditor.yearlyOnDate', { '=1': '{date}', other: '{interval} {date}' }), []);
  assert.deepEqual(one('zh', 'recurrenceEditor.yearlyOnDate', { other: '' }), ['recurrenceEditor.yearlyOnDate (other): empty']);
  assert.deepEqual(one('zh', 'recurrenceEditor.yearlyOnDate', '{interval} {day}'), ['recurrenceEditor.yearlyOnDate: {day} is not a placeholder of this text', 'recurrenceEditor.yearlyOnDate: {date} is missing']);
  assert.deepEqual(one('zh', 'pager.label', ''), ['pager.label: empty']);
  // Ordinals by weekday: none, or six phrases for all seven days.
  const ordinals = (monday, others = 'a|b|c|d|e|f') => {
    const keys = Object.keys(english.recurrenceEditor).filter((key) => /^ordinal\w+day$/.test(key));
    const own = Object.fromEntries(keys.map((key) => [key, key === 'ordinalMonday' ? monday : others]));
    return sourceProblems({ tag: 'ru', kind: 'full', meta: {}, catalog: { recurrenceEditor: Object.freeze(own) }, english: { recurrenceEditor: Object.fromEntries(keys.map((key) => [key, ''])) }, registry });
  };
  assert.deepEqual([...ordinals('a|b|c|d|e|f'), ...ordinals('', '')], []);
  assert.match(ordinals('').join(), /^recurrenceEditor\.ordinalMonday: empty, but .*: fill all seven days or none$/);
  assert.deepEqual(ordinals('a|b|c|d||f'), ['recurrenceEditor.ordinalMonday: needs six phrases separated by "|" (first to fifth, last), has 5']);

  const lanes = (position) =>
    sourceProblems({
      tag: 'ja',
      kind: 'full',
      meta: { review: [] },
      catalog: { kanban: Object.freeze({ position }) },
      english: { kanban: { position: { other: '{column}{lane}, {index} of {count}' } } },
      registry: new Map(),
    });
  assert.deepEqual(lanes('{column}{lane} {index}/{count}'), []);
  assert.deepEqual(lanes({ other: '{column}{lane} {index}/{count}' }), []);
  assert.deepEqual(lanes({ withLane: '{column} {lane} {index}/{count}', withoutLane: { other: '{column} {index}/{count}' } }), []);
  assert.deepEqual(lanes({ withLane: '{column} {index}/{count}' }), ['kanban.position.withLane: {lane} is missing', 'kanban.position.withoutLane: missing']);
  assert.deepEqual(lanes({ withLane: '{column} {lane} {index}/{count}', withoutLane: '{column}{lane} {index}/{count}' }), ['kanban.position.withoutLane: {lane} is not a placeholder of this text']);
});

test('every CLDR locale has a pack kind and a translation to fall back to', () => {
  const tags = publicTags().filter((tag) => !ALIAS_TAGS.includes(tag));
  const count = (kind) => tags.filter((tag) => kindOf(tag) === kind).length;
  assert.deepEqual([cldr().available.length, tags.length, count('full'), count('delta'), count('inherit')], [657, 656, 274, 14, 368], 'review DELTA_TAGS when these change');
  assert.equal(cldr().rtl.length, 64);
  for (const tag of publicTags()) assert.equal(kindOf(chainOf(tag).at(-1)), 'full', tag);
  const chains = ['zh-TW', 'zh-CN', 'zh-HK', 'zh-Hant-MO', 'sr-Cyrl', 'sr-Latn', 'nb', 'nn', 'en-GB', 'ca-ES-valencia', 'hi-Latn'].map((tag) => chainOf(tag).join(' '));
  assert.deepEqual(chains, ['zh-TW zh-Hant', 'zh-CN zh', 'zh-HK zh-Hant-HK zh-Hant', 'zh-Hant-MO zh-Hant-HK zh-Hant', 'sr-Cyrl sr', 'sr-Latn', 'nb no', 'nn', 'en-GB en-001 en', 'ca-ES-valencia ca', 'hi-Latn']);
  // Export names are unique and never hide a family.
  const names = [...publicTags().map(exportName), ...Object.keys(english), 'locale'];
  assert.equal(new Set(names).size, names.length);
});

test('drafts and missing translations have no pack, nor does a locale that builds on one', () => {
  const { families } = sources.find((s) => s.tag === 'en');
  const source = (tag, status, own = families) => ({ dir: tag, tag, kind: kindOf(tag), meta: { status }, families: own, problems: [] });
  const build = (...list) => generatePacks([source('en', 'needs-review'), ...list]);
  assert.equal(build(source('de', 'draft')).packs.has('de-AT'), false);
  assert.deepEqual(build(source('de', 'draft')).unused, ['de']);
  const partial = build(source('de', 'reviewed'), source('de-CH', 'draft', {}));
  assert.deepEqual(['de', 'de-AT', 'de-CH', 'de-LI'].map((tag) => partial.packs.has(tag)), [true, true, false, false]);
  assert.match(partial.packs.get('de-AT'), /, de as deAT \} from '\.\/de\.js';/);
  assert.doesNotMatch(partial.packs.get('de'), /not reviewed/);

  // A delta merges its own families and passes the others through.
  const delta = build(source('en-001', 'needs-review', { navigation: ['pager'] })).packs;
  assert.match(delta.get('en-001'), /export const pager: LocalePack\['pager'\] = \/\* @__PURE__ \*\/ mergeFamily<LocalePack\['pager'\]>\(pagerBase, pagerDelta\);/);
  assert.match(delta.get('en-001'), /export \{ [^}]*\bdataGrid\b[^}]* \} from '\.\/en\.js';/);
  assert.match(delta.get('en-GB'), /en001 as enGB \} from '\.\/en-001\.js';/);

  const { navigation: _, ...incomplete } = families;
  assert.throws(() => build(source('de', 'needs-review', incomplete)), /de\/navigation\.ts: the file is missing \(pager, /);
  const noPager = { ...families, navigation: families.navigation.filter((family) => family !== 'pager') };
  assert.throws(() => build(source('de', 'needs-review', noPager)), /de\/navigation\.ts: pager is missing/);
  assert.throws(() => build(source('de', 'needs-review', { ...families, core: [...families.core, 'extra'] })), /extra is not a family/);
});

test('the built packs are the available ones, frozen, complete and free of packages', async () => {
  const dist = join(root, 'packages/locales/dist/packs');
  const built = readdirSync(dist).filter((name) => name.endsWith('.js')).map((name) => name.slice(0, -3)).sort();
  const resolved = resolvePacks(new Map(sources.map((s) => [s.tag, s.meta.status])));
  assert.deepEqual(built, resolved.filter((r) => r.available).map((r) => r.tag).sort());
  const families = Object.keys(english).sort();
  for (const tag of built) {
    const file = join(dist, `${tag}.js`);
    const { locale, [exportName(tag)]: catalog, ...named } = await import(pathToFileURL(file).href);
    assert.equal(locale, tag);
    assert.ok(Object.isFrozen(catalog), tag);
    assert.deepEqual(Object.keys(catalog).sort(), families, tag);
    assert.deepEqual(Object.keys(named).sort(), families, tag);
    for (const family of families) {
      assert.equal(named[family], catalog[family], `${tag} ${family}`);
      assert.ok(Object.isFrozen(catalog[family]), `${tag} ${family}`);
    }
    const graph = importGraph(file);
    assert.deepEqual([...graph.packages, ...graph.missing], [], tag);
  }
});
