// Bashkir text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
// Nouns stay singular after a number, so the counts need no plural forms.
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'Бер нәмә лә табылманы',
  noData: 'Варианттар юҡ',
  loading: 'Йөкләнә…',
  loadError: 'Һорауҙы үтәп булманы',
  retry: 'Ҡабатлап ҡарау',
  selectAll: 'Барыһын да һайлау',
  deselectAll: 'Һайлауҙы алыу',
  clear: 'Таҙартыу',
  removeValue: (label: string): string => `Алып ташлау: ${label}`,
  selectedCount: (count: number): string => `Һайланды: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Һөҙөмтә юҡ' : `Һөҙөмтәләр: ${count}`),
  limitReached: (max: number): string => `Һайлау сигенә етте: ${max}`,
  search: 'Эҙләү',
  close: 'Ябыу',
  toggle: 'Варианттарҙы күрһәтеү',
  selectedValues: 'Һайланған ҡиммәттәр',
  create: (text: string): string => `Өҫтәү: «${text}»`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Йөкләнә…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Элементтар юҡ',
  noResults: 'Тап килеүҙәр табылманы',
  loading: 'Йөкләнә…',
  loadError: 'Элементтарҙы йөкләп булманы',
  retry: 'Ҡабатлап ҡарау',
  searchLabel: 'Эҙләү',
  selectAll: 'Барыһын да һайлау',
  resultCount: { zero: 'Һөҙөмтә юҡ', other: 'Һөҙөмтәләр: {count}' },
  selectionLimit: 'Һайлау сигенә етте: {max}',
  moved: 'Күсерелде: {label}, урын {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Тәҡдимдәр',
  noResults: 'Һөҙөмтә юҡ',
  loading: 'Йөкләнә…',
  loadError: 'Тәҡдимдәрҙе йөкләп булманы',
});
