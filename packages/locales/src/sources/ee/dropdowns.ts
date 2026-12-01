// Ewe text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Womekpɔ naneke o',
  noData: 'Tiatia aɖeke meli o',
  loading: 'Ele vavam…',
  loadError: 'Biabia la medze edzi o',
  retry: 'Gbugbɔ te kpɔ',
  selectAll: 'Tia wo katã',
  deselectAll: 'Ɖe tiatia katã ɖa',
  clear: 'Klɔ ɖa',
  removeValue: (label: string): string => `Ɖe ${label} ɖa`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => (plural === 'one' ? 'Wotia nu ɖeka' : `Wotia nu ${count}`),
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Womekpɔ naneke o' : plural === 'one' ? 'Nu ɖeka dze' : `Nu ${count} dze`),
  limitReached: (max: number): string => `Èɖo tiatia ƒe seɖoƒe: ${max}`,
  search: 'Di',
  close: 'Tu',
  toggle: 'Fia tiatiawo',
  selectedValues: 'Asixɔxɔ siwo wotia',
  create: (text: string): string => `Tsɔ “${text}” kpe ɖe eŋu`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Ele vavam…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Nu aɖeke meli o',
  noResults: 'Naneke mesɔ o',
  loading: 'Ele vavam…',
  loadError: 'Nuawo mete ŋu va o',
  retry: 'Gbugbɔ te kpɔ',
  searchLabel: 'Di',
  selectAll: 'Tia wo katã',
  resultCount: { zero: 'Womekpɔ naneke o', one: 'Nu ɖeka dze', other: 'Nu {count} dze' },
  selectionLimit: 'Èɖo tiatia ƒe seɖoƒe: {max}',
  moved: '{label}: teƒe yeye {position} le {count} me',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Aɖaŋuɖoɖowo',
  noResults: 'Womekpɔ naneke o',
  loading: 'Ele vavam…',
  loadError: 'Aɖaŋuɖoɖowo mete ŋu va o',
});
