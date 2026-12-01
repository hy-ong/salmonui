// Old Prussian (revived) text of the @salmonui/dropdowns families.
// Plural forms: `one` (1, 21, 31...) takes the singular, `zero` (0, 10-20,
// 30...) and `other` take the plural.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Niainai rezultātai ni ast rasstai',
  noData: 'Niainai isrīnkimai',
  loading: 'Pakrāusnā…',
  loadError: 'Prasīsna ni isdīlinta',
  retry: 'Pērbandīt',
  selectAll: 'Isrīnkt wissan',
  deselectAll: 'Etrīnkt wissan',
  clear: 'Isskīstint',
  removeValue: (label: string): string => `Isimt: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    plural === 'one' ? `${count} dāikts isrīnkts` : `${count} dāiktai isrīnktai`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    count === 0 ? 'Niainai rezultātai' : plural === 'one' ? `${count} rezultāts` : `${count} rezultātai`,
  limitReached: (max: number): string => `Isrīnkimu rūbiks ast pagaūts: ${max}`,
  search: 'Laukīt',
  close: 'Uzwērt',
  toggle: 'Pawaidint isrīnkimans',
  selectedValues: 'Isrīnktas wērtis',
  create: (text: string): string => `Pridāt „${text}“`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Pakrāusnā…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Niainai dāiktai',
  noResults: 'Niainai rezultātai ni ast rasstai',
  loading: 'Pakrāusnā…',
  loadError: 'Ni mazīngi pakrāut dāiktans',
  retry: 'Pērbandīt',
  searchLabel: 'Laukīt',
  selectAll: 'Isrīnkt wissan',
  resultCount: { zero: '{count} rezultātai', one: '{count} rezultāts', other: '{count} rezultātai' },
  selectionLimit: {
    zero: 'Isrīnkimu rūbiks ast pagaūts: {max}',
    one: 'Isrīnkimu rūbiks ast pagaūts: {max}',
    other: 'Isrīnkimu rūbiks ast pagaūts: {max}',
  },
  moved: {
    zero: '{label} pernests prei dāiktan {position} is {count}',
    one: '{label} pernests prei dāiktan {position} is {count}',
    other: '{label} pernests prei dāiktan {position} is {count}',
  },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Isprawīsnas',
  noResults: 'Niainai rezultātai',
  loading: 'Pakrāusnā…',
  loadError: 'Ni mazīngi pakrāut isprawīsnans',
});
