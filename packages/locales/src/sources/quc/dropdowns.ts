// K'iche' text of the @salmonui/dropdowns families (ALMG spelling, Guatemala).
// K'iche' has no plural forms in CLDR, and nouns after a number stay the same.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: "Maj xriqitaj",
  noData: "Maj cha'oj",
  loading: "Kak'am loq…",
  loadError: "Man xb'antaj ta ri k'utuj",
  retry: "Chatijtob'ej chik",
  selectAll: "Chacha' ronojel",
  deselectAll: "Chesaj ronojel ri cha'om",
  clear: "Chach'aja'",
  removeValue: (label: string): string => `Chesaj: ${label}`,
  selectedCount: (count: number): string => `${count} jastaq cha'om`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? "Maj xriqitaj" : `${count} xriqitaj`),
  limitReached: (max: number): string => `Xopan pa ri k'isb'al cha'oj: ${max}`,
  search: "Chatzukuj",
  close: "Chatz'apij",
  toggle: "Chak'utu' ri taq cha'oj",
  selectedValues: "Taq rajil cha'om",
  create: (text: string): string => `Chatz'aqatisaj “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: "Kak'am loq…",
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: "Maj jastaq",
  noResults: "Maj xriqitaj",
  loading: "Kak'am loq…",
  loadError: "Man xek'am ta loq ri jastaq",
  retry: "Chatijtob'ej chik",
  searchLabel: "Chatzukuj",
  selectAll: "Chacha' ronojel",
  resultCount: { zero: "Maj xriqitaj", other: "{count} xriqitaj" },
  selectionLimit: { other: "Xopan pa ri k'isb'al cha'oj: {max}" },
  moved: { other: "{label} xsilob'ax pa ri k'ojlib'al {position} chi kech {count}" },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: "Taq pixab'",
  noResults: "Maj xriqitaj",
  loading: "Kak'am loq…",
  loadError: "Man xek'am ta loq ri taq pixab'",
});
