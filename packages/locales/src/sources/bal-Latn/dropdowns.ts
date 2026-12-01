// Balochi (Latin script) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
// A noun after a number stays singular.
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Hech natija nadarkapt',
  noData: 'Hech gechénk nést',
  loading: 'Bár bayagá ent…',
  loadError: 'Lóthag sarpad nabut',
  retry: 'Padá kosh kanag',
  selectAll: 'Sajjahénán gechén kanag',
  deselectAll: 'Sajjahénay gechéná dur kanag',
  clear: 'Sáp kanag',
  removeValue: (label: string): string => `Dur kanag: ${label}`,
  selectedCount: (count: number): string => `${count} chiz gechén butag`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Hech natija nést' : `${count} natija`),
  limitReached: (max: number): string => `Gechén kanagay hadd (${max}) sar but`,
  search: 'Shóház',
  close: 'Bandh kanag',
  toggle: 'Gechénkán pésh dár',
  selectedValues: 'Gechén kortagén kimat',
  create: (text: string): string => `Gésh kanag: “${text}”`,
});

export const select = dropdown;

export const combobox = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Bár bayagá ent…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Hech chiz nést',
  noResults: 'Hech hamdapén natija nadarkapt',
  loading: 'Bár bayagá ent…',
  loadError: 'Chiz bár nabutant',
  retry: 'Padá kosh kanag',
  searchLabel: 'Shóház',
  selectAll: 'Sajjahénán gechén kanag',
  resultCount: { zero: 'Hech natija nést', one: 'Yak natija', other: '{count} natija' },
  selectionLimit: 'Gechén kanagay hadd ({max}) sar but',
  moved: '{label}: nókén jág {position} ach {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Saláh',
  noResults: 'Hech natija nést',
  loading: 'Bár bayagá ent…',
  loadError: 'Saláh bár nabutant',
});
