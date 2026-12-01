// Q'eqchi' text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: "Maak'a' naxtaw",
  noData: "Maak'a' sik'leb'",
  loading: "Yook xk'amb'al…",
  loadError: "Ink'a' xk'ulman li patz'om",
  retry: "Yal wi' chik",
  selectAll: "Sik' ru chixjunil",
  deselectAll: "Isi xsik'b'al chixjunil",
  clear: "Saqob'resi",
  removeValue: (label: string): string => `Isi ${label}`,
  selectedCount: (count: number): string => `Sik'b'il: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? "Maak'a' naxtaw" : `Xtaw: ${count}`),
  limitReached: (max: number): string => `Ak xtaw li ajl re sik'ok: ${max}`,
  search: "Sik'",
  close: "Tz'apb'",
  toggle: "K'utb'esi li sik'leb'",
  selectedValues: "Li sik'b'il",
  create: (text: string): string => `Tz'aqob'resi “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: "Yook xk'amb'al…",
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: "Maak'a' wan",
  noResults: "Maak'a' naxtaw",
  loading: "Yook xk'amb'al…",
  loadError: "Ink'a' xk'ame'",
  retry: "Yal wi' chik",
  searchLabel: "Sik'",
  selectAll: "Sik' ru chixjunil",
  resultCount: { zero: "Maak'a' naxtaw", other: 'Xtaw: {count}' },
  selectionLimit: "Ak xtaw li ajl re sik'ok: {max}",
  moved: 'Xeek {label}: {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: "Chaab'il aatin",
  noResults: "Maak'a' naxtaw",
  loading: "Yook xk'amb'al…",
  loadError: "Ink'a' xk'ame' li chaab'il aatin",
});
