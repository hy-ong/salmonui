// Chiga (Rukiga) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
// Counts use "label: number", so the noun classes need no agreement.
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'Tihariho ekyabonekire',
  noData: 'Tihariho by’okutoorana',
  loading: 'Nikireetwa…',
  loadError: 'Ekishabo kyangire',
  retry: 'Ongera ogyezeho',
  selectAll: 'Toorana byona',
  deselectAll: 'Ihaho byona ebitooranirwe',
  clear: 'Siimuura',
  removeValue: (label: string): string => `Ihaho: ${label}`,
  selectedCount: (count: number): string => `Ebitooranirwe: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Tihariho ekyabonekire' : `Ebyabonekire: ${count}`),
  limitReached: (max: number): string => `Ahaheru h’okutoorana hahikire: ${max}`,
  search: 'Serura',
  close: 'Kinga',
  toggle: 'Yoreka eby’okutoorana',
  selectedValues: 'Ebitooranirwe',
  create: (text: string): string => `Yongyeraho: “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Nikireetwa…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Tihariho bintu',
  noResults: 'Tihariho ekyabonekire',
  loading: 'Nikireetwa…',
  loadError: 'Kureeta ebintu kwangire',
  retry: 'Ongera ogyezeho',
  searchLabel: 'Serura',
  selectAll: 'Toorana byona',
  resultCount: { one: 'Ebyabonekire: {count}', other: 'Ebyabonekire: {count}' },
  selectionLimit: { one: 'Ahaheru h’okutoorana hahikire: {max}', other: 'Ahaheru h’okutoorana hahikire: {max}' },
  moved: { one: '{label}: omwanya {position} / {count}', other: '{label}: omwanya {position} / {count}' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Ebihabuuro',
  noResults: 'Tihariho ekyabonekire',
  loading: 'Nikireetwa…',
  loadError: 'Kureeta ebihabuuro kwangire',
});
