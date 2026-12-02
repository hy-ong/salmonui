// Bambara text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Foyi ma sɔrɔ',
  noData: 'Sugandili si tɛ',
  loading: 'A bɛ ka doni…',
  loadError: 'Ɲininkali ma ɲɛ',
  retry: 'A kɔrɔbɔ tugun',
  selectAll: 'Bɛɛ sugandi',
  deselectAll: 'Sugandili bɛɛ bɔ',
  clear: 'Saniya',
  removeValue: (label: string): string => `Bɔ: ${label}`,
  selectedCount: (count: number): string => `Fɛn ${count} sugandilen`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Foyi ma sɔrɔ' : `Jaabi ${count}`),
  limitReached: (max: number): string => `Sugandili dan sera: ${max}`,
  search: 'Ɲini',
  close: 'Datugu',
  toggle: 'Sugandiliw jira',
  selectedValues: 'Hakɛ sugandilenw',
  create: (text: string): string => `“${text}” fara a kan`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'A bɛ ka doni…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Fɛn si tɛ',
  noResults: 'Foyi ma sɔrɔ min bɛ bɛn',
  loading: 'A bɛ ka doni…',
  loadError: 'Fɛnw ma se ka doni',
  retry: 'A kɔrɔbɔ tugun',
  searchLabel: 'Ɲini',
  selectAll: 'Bɛɛ sugandi',
  resultCount: { zero: 'Foyi ma sɔrɔ', other: 'Jaabi {count}' },
  selectionLimit: 'Sugandili dan sera: {max}',
  moved: '{label} taara yɔrɔ {position} la, ka bɔ {count} la',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Laadiliw',
  noResults: 'Foyi ma sɔrɔ',
  loading: 'A bɛ ka doni…',
  loadError: 'Laadiliw ma se ka doni',
});
