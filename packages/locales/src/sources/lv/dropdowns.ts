// Latvian text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Nekas nav atrasts',
  noData: 'Nav opciju',
  loading: 'Notiek ielāde…',
  loadError: 'Pieprasījums neizdevās',
  retry: 'Mēģināt vēlreiz',
  selectAll: 'Atlasīt visu',
  deselectAll: 'Noņemt visu atlasi',
  clear: 'Notīrīt',
  removeValue: (label: string): string => `Noņemt: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => (plural === 'one' ? `Atlasīts ${count} vienums` : `Atlasīti ${count} vienumi`),
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    count === 0 ? 'Nav rezultātu' : `${count} ${plural === 'zero' ? 'rezultātu' : plural === 'one' ? 'rezultāts' : 'rezultāti'}`,
  limitReached: (max: number): string => `Sasniegts atlases ierobežojums: ${max}`,
  search: 'Meklēt',
  close: 'Aizvērt',
  toggle: 'Rādīt opcijas',
  selectedValues: 'Atlasītās vērtības',
  create: (text: string): string => `Pievienot „${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Notiek ielāde…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Nav vienumu',
  noResults: 'Atbilstības nav atrastas',
  loading: 'Notiek ielāde…',
  loadError: 'Neizdevās ielādēt vienumus',
  retry: 'Mēģināt vēlreiz',
  searchLabel: 'Meklēt',
  selectAll: 'Atlasīt visu',
  // `zero` is also used for 10 to 20, 30, ..., so it keeps the number.
  resultCount: { zero: '{count} rezultātu', one: '{count} rezultāts', other: '{count} rezultāti' },
  selectionLimit: 'Sasniegts atlases ierobežojums: {max}',
  moved: '{label}: jaunā pozīcija ir {position} no {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Ieteikumi',
  noResults: 'Nav rezultātu',
  loading: 'Notiek ielāde…',
  loadError: 'Neizdevās ielādēt ieteikumus',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Pieejamie',
  targetList: 'Atlasītie',
  moveToTarget: 'Pārvietot uz atlasītajiem',
  moveToSource: 'Atgriezt pie pieejamajiem',
  remove: 'Noņemt: {label}',
  selectAll: 'Atlasīt visu',
  searchLabel: 'Meklēt',
  noData: 'Nav vienumu',
  noResults: 'Atbilstības nav atrastas',
  previousPage: 'Iepriekšējā lapa',
  nextPage: 'Nākamā lapa',
});
