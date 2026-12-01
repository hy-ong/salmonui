// Breton text of the @salmonui/dropdowns families (peurunvan spelling).
// "elfenn" (item) never mutates; "disoc’h" (result) softens to "zisoc’h"
// after 2 (`two`). `many` (millions) takes "a" and the plural.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Disoc’h ebet kavet',
  noData: 'Dibab ebet',
  loading: 'O kargañ…',
  loadError: 'C’hwitet eo ar goulenn',
  retry: 'Klask en-dro',
  selectAll: 'Diuzañ pep tra',
  deselectAll: 'Diziuzañ pep tra',
  clear: 'Skarzhañ',
  removeValue: (label: string): string => `Dilemel ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${count} ${plural === 'many' ? 'a elfennoù' : 'elfenn'} diuzet`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    count === 0 ? 'Disoc’h ebet' : `${count} ${plural === 'many' ? 'a zisoc’hoù' : plural === 'two' ? 'zisoc’h' : 'disoc’h'}`,
  limitReached: (max: number): string => `Tizhet eo bevenn an diuzadur (${max})`,
  search: 'Klask',
  close: 'Serriñ',
  toggle: 'Diskouez an dibaboù',
  selectedValues: 'Talvoudoù diuzet',
  create: (text: string): string => `Ouzhpennañ “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'O kargañ…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Elfenn ebet',
  noResults: 'Disoc’h ebet kavet',
  loading: 'O kargañ…',
  loadError: 'N’eus ket bet tu da gargañ an elfennoù',
  retry: 'Klask en-dro',
  searchLabel: 'Klask',
  selectAll: 'Diuzañ pep tra',
  resultCount: { one: '{count} disoc’h', two: '{count} zisoc’h', few: '{count} disoc’h', many: '{count} a zisoc’hoù', other: '{count} disoc’h' },
  selectionLimit: 'Tizhet eo bevenn an diuzadur ({max})',
  moved: '{label}: lec’hiadur nevez {position} diwar {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Kinnigoù',
  noResults: 'Disoc’h ebet',
  loading: 'O kargañ…',
  loadError: 'N’eus ket bet tu da gargañ ar c’hinnigoù',
});
