// Swahili text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Hakuna matokeo yaliyopatikana',
  noData: 'Hakuna chaguo',
  loading: 'Inapakia…',
  loadError: 'Ombi limeshindwa',
  retry: 'Jaribu tena',
  selectAll: 'Chagua zote',
  deselectAll: 'Acha kuchagua zote',
  clear: 'Safisha',
  removeValue: (label: string): string => `Ondoa ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => (plural === 'one' ? `Kipengee ${count} kimechaguliwa` : `Vipengee ${count} vimechaguliwa`),
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Hakuna matokeo' : plural === 'one' ? `Tokeo ${count}` : `Matokeo ${count}`),
  limitReached: (max: number): string => `Umefikia kikomo cha kuchagua: ${max}`,
  search: 'Tafuta',
  close: 'Funga',
  toggle: 'Onyesha chaguo',
  selectedValues: 'Thamani zilizochaguliwa',
  create: (text: string): string => `Ongeza “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Inapakia…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Hakuna vipengee',
  noResults: 'Hakuna kinacholingana',
  loading: 'Inapakia…',
  loadError: 'Imeshindwa kupakia vipengee',
  retry: 'Jaribu tena',
  searchLabel: 'Tafuta',
  selectAll: 'Chagua vyote',
  resultCount: { zero: 'Hakuna matokeo', one: 'Tokeo {count}', other: 'Matokeo {count}' },
  selectionLimit: 'Umefikia kikomo cha kuchagua: {max}',
  moved: '{label}: nafasi mpya ni {position} kati ya {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Mapendekezo',
  noResults: 'Hakuna matokeo',
  loading: 'Inapakia…',
  loadError: 'Imeshindwa kupakia mapendekezo',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Vinavyopatikana',
  targetList: 'Vilivyochaguliwa',
  moveToTarget: 'Hamishia kwenye vilivyochaguliwa',
  moveToSource: 'Rudisha kwenye vinavyopatikana',
  remove: 'Ondoa {label}',
  selectAll: 'Chagua vyote',
  searchLabel: 'Tafuta',
  noData: 'Hakuna vipengee',
  noResults: 'Hakuna kinacholingana',
  previousPage: 'Ukurasa uliotangulia',
  nextPage: 'Ukurasa unaofuata',
});
