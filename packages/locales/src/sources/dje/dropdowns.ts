// Zarma (Zarmaciine) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'Hay kulu mana gar',
  noData: 'Suubayaŋ kulu si no',
  loading: 'A go ga zumandi…',
  loadError: 'Ŋwaarayyaŋ mana hin',
  retry: 'Tee koyne',
  selectAll: 'Kulu suuba',
  deselectAll: 'Suubayaŋ kulu kaa',
  clear: 'Tuusu',
  removeValue: (label: string): string => `Kaa: ${label}`,
  selectedCount: (count: number): string => `Kaŋ i suuba: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Hay kulu mana gar' : `Kaŋ i gar: ${count}`),
  limitReached: (max: number): string => `Suubayaŋ hirri to: ${max}`,
  search: 'Ceeci',
  close: 'Daabu',
  toggle: 'Suubayaŋ cebe',
  selectedValues: 'Darza kaŋ i suuba',
  create: (text: string): string => `Tonton: “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'A go ga zumandi…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Hay kulu si no',
  noResults: 'Hay kulu mana gar',
  loading: 'A go ga zumandi…',
  loadError: 'Hayey mana hin ka zumandi',
  retry: 'Tee koyne',
  searchLabel: 'Ceeci',
  selectAll: 'Kulu suuba',
  resultCount: /* @__PURE__ */ Object.freeze({ zero: 'Hay kulu mana gar', other: 'Kaŋ i gar: {count}' }),
  selectionLimit: 'Suubayaŋ hirri to: {max}',
  moved: '{label}: nangu {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Saawarayaŋ',
  noResults: 'Hay kulu mana gar',
  loading: 'A go ga zumandi…',
  loadError: 'Saawarayaŋ mana hin ka zumandi',
});
