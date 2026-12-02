// Nheengatu text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'Ti uwasemu nẽ maã',
  noData: 'Ti aikué purawakasawa',
  loading: 'Usika…',
  loadError: 'Purandusawa uyawí',
  retry: 'Reyupirũ yuíri',
  selectAll: 'Repurawaka upaĩ',
  deselectAll: 'Reyuká upaĩ purawakasawa',
  clear: 'Reyuká upaĩ',
  removeValue: (label: string): string => `Reyuká: ${label}`,
  selectedCount: (count: number): string => `Repurawaka: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Ti uwasemu nẽ maã' : `Uwasemu: ${count}`),
  limitReached: (max: number): string => `Repurawaka turusú rete ${max}`,
  search: 'Resikari',
  close: 'Resukenda',
  toggle: 'Remukameẽ purawakasawa itá',
  selectedValues: 'Waru repurawaka itá',
  create: (text: string): string => `Remuapiri “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Usika…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Ti aikué maã',
  noResults: 'Ti uwasemu nẽ maã',
  loading: 'Usika…',
  loadError: 'Ti usika maã itá',
  retry: 'Reyupirũ yuíri',
  searchLabel: 'Resikari',
  selectAll: 'Repurawaka upaĩ',
  resultCount: { zero: 'Ti uwasemu nẽ maã', other: 'Uwasemu: {count}' },
  selectionLimit: { other: 'Repurawaka turusú rete {max}' },
  moved: { other: '{label} usasá rendawa {position} kití ({position} / {count})' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Kuntaisawa itá',
  noResults: 'Ti uwasemu nẽ maã',
  loading: 'Usika…',
  loadError: 'Ti usika kuntaisawa itá',
});
