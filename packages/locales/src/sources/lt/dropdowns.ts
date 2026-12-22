// Lithuanian text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Rezultatų nerasta',
  noData: 'Parinkčių nėra',
  loading: 'Įkeliama…',
  loadError: 'Užklausa nepavyko',
  retry: 'Bandyti dar kartą',
  selectAll: 'Pasirinkti viską',
  deselectAll: 'Atšaukti visus pasirinkimus',
  clear: 'Išvalyti',
  removeValue: (label: string): string => `Pašalinti: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    plural === 'one' ? `Pasirinktas ${count} elementas` : plural === 'few' ? `Pasirinkti ${count} elementai` : `Pasirinkta ${count} elementų`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    count === 0 ? 'Rezultatų nėra' : `${count} ${plural === 'one' ? 'rezultatas' : plural === 'few' ? 'rezultatai' : 'rezultatų'}`,
  limitReached: (max: number): string => `Pasiekta pasirinkimo riba: ${max}`,
  search: 'Ieškoti',
  close: 'Uždaryti',
  toggle: 'Rodyti parinktis',
  selectedValues: 'Pasirinktos reikšmės',
  create: (text: string): string => `Pridėti „${text}“`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Įkeliama…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Elementų nėra',
  noResults: 'Atitikmenų nerasta',
  loading: 'Įkeliama…',
  loadError: 'Nepavyko įkelti elementų',
  retry: 'Bandyti dar kartą',
  searchLabel: 'Ieškoti',
  selectAll: 'Pasirinkti viską',
  resultCount: { zero: 'Rezultatų nėra', one: '{count} rezultatas', few: '{count} rezultatai', other: '{count} rezultatų' },
  selectionLimit: 'Pasiekta pasirinkimo riba: {max}',
  moved: 'Perkelta: {label}, {position} vieta iš {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Pasiūlymai',
  noResults: 'Rezultatų nėra',
  loading: 'Įkeliama…',
  loadError: 'Nepavyko įkelti pasiūlymų',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Galimi',
  targetList: 'Pasirinkti',
  moveToTarget: 'Perkelti į pasirinktus',
  moveToSource: 'Grąžinti į galimus',
  remove: 'Pašalinti: {label}',
  selectAll: 'Pasirinkti viską',
  searchLabel: 'Ieškoti',
  noData: 'Elementų nėra',
  noResults: 'Atitikmenų nerasta',
  previousPage: 'Ankstesnis puslapis',
  nextPage: 'Kitas puslapis',
});
