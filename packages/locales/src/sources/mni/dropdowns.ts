// Manipuri (Meitei, Bengali script) text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'মহৈ ফংদে',
  noData: 'খনবা লৈতে',
  loading: 'লোড তৌরি…',
  loadError: 'হায়জবা মায় পাক্ত্রে',
  retry: 'অমুক হন্না হোৎনবা',
  selectAll: 'পুম্নমক খনবা',
  deselectAll: 'পুম্নমক খনবা লৌথোকপা',
  clear: 'শেংদোকপা',
  removeValue: (label: string): string => `${label} লৌথোকপা`,
  selectedCount: (count: number): string => `খনখ্রবা পোৎ: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'মহৈ লৈতে' : `মহৈ ${count}`),
  limitReached: (max: number): string => `খনবগী ঙমখৈ য়ৌখ্রে: ${max}`,
  search: 'থিবা',
  close: 'থিংজিনবা',
  toggle: 'খনবা উৎপা',
  selectedValues: 'খনখ্রবা মমলশিং',
  create: (text: string): string => `“${text}” হাপচিনবা`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'লোড তৌরি…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'পোৎ লৈতে',
  noResults: 'মান্নবা ফংদে',
  loading: 'লোড তৌরি…',
  loadError: 'পোৎশিং লোড তৌবা ঙম্লমদে',
  retry: 'অমুক হন্না হোৎনবা',
  searchLabel: 'থিবা',
  selectAll: 'পুম্নমক খনবা',
  resultCount: { zero: 'মহৈ লৈতে', other: 'মহৈ {count}' },
  selectionLimit: 'খনবগী ঙমখৈ য়ৌখ্রে: {max}',
  moved: '{label}: অনৌবা মফম {position}/{count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'পাউতাক',
  noResults: 'মহৈ লৈতে',
  loading: 'লোড তৌরি…',
  loadError: 'পাউতাক লোড তৌবা ঙম্লমদে',
});
