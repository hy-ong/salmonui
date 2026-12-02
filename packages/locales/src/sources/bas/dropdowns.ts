// Basaa (Ɓàsàa) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'Tɔ jam i nlɛba',
  noData: 'Tɔ mapɔhɔl',
  loading: 'Bɛm…',
  loadError: 'Mbadga i nkɔ̀la bē',
  retry: 'Nɔɔdɛ ki',
  selectAll: 'Pɔhɔl gwɔbisɛ',
  deselectAll: 'Heya mapɔhɔl momasɛ',
  clear: 'Pubus',
  removeValue: (label: string): string => `Heya: ${label}`,
  selectedCount: (count: number): string => `Mi mpɔhlana: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Tɔ jam i nlɛba' : `Mi nlɛba: ${count}`),
  limitReached: (max: number): string => `Ŋkɛ̀ u mapɔhɔl u mpam: ${max}`,
  search: 'Yeŋ',
  close: 'Yip',
  toggle: 'Ɛba mapɔhɔl',
  selectedValues: 'Ntel i mpɔhlana',
  create: (text: string): string => `Kɔndɛ: “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Bɛm…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Tɔ jam',
  noResults: 'Tɔ jam i nlɛba',
  loading: 'Bɛm…',
  loadError: 'Màm ma nlɔ bē',
  retry: 'Nɔɔdɛ ki',
  searchLabel: 'Yeŋ',
  selectAll: 'Pɔhɔl gwɔbisɛ',
  resultCount: { zero: 'Tɔ jam i nlɛba', other: 'Mi nlɛba: {count}' },
  selectionLimit: 'Ŋkɛ̀ u mapɔhɔl u mpam: {max}',
  moved: '{label}: hɔma {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Makɛ̂k',
  noResults: 'Tɔ jam i nlɛba',
  loading: 'Bɛm…',
  loadError: 'Makɛ̂k ma nlɔ bē',
});
