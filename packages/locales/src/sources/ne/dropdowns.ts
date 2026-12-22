// Nepali text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'कुनै नतिजा भेटिएन',
  noData: 'कुनै विकल्प छैन',
  loading: 'लोड हुँदै छ…',
  loadError: 'अनुरोध असफल भयो',
  retry: 'फेरि प्रयास गर्नुहोस्',
  selectAll: 'सबै चयन गर्नुहोस्',
  deselectAll: 'सबैको चयन हटाउनुहोस्',
  clear: 'खाली गर्नुहोस्',
  removeValue: (label: string): string => `हटाउनुहोस्: ${label}`,
  selectedCount: (count: number): string => `${count} वस्तु चयन गरियो`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'कुनै नतिजा छैन' : `${count} नतिजा`),
  limitReached: (max: number): string => `चयनको सीमा पुग्यो: ${max}`,
  search: 'खोज्नुहोस्',
  close: 'बन्द गर्नुहोस्',
  toggle: 'विकल्पहरू देखाउनुहोस्',
  selectedValues: 'चयन गरिएका मानहरू',
  create: (text: string): string => `थप्नुहोस्: “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'लोड हुँदै छ…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'कुनै वस्तु छैन',
  noResults: 'केही मेल खाएन',
  loading: 'लोड हुँदै छ…',
  loadError: 'वस्तुहरू लोड गर्न सकिएन',
  retry: 'फेरि प्रयास गर्नुहोस्',
  searchLabel: 'खोज्नुहोस्',
  selectAll: 'सबै चयन गर्नुहोस्',
  resultCount: { zero: 'कुनै नतिजा छैन', one: '{count} नतिजा', other: '{count} नतिजा' },
  selectionLimit: 'चयनको सीमा पुग्यो: {max}',
  moved: 'सारियो: {label}, नयाँ स्थान: {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'सुझावहरू',
  noResults: 'कुनै नतिजा छैन',
  loading: 'लोड हुँदै छ…',
  loadError: 'सुझावहरू लोड गर्न सकिएन',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'उपलब्ध',
  targetList: 'चयन गरिएका',
  moveToTarget: 'चयन गरिएकामा सार्नुहोस्',
  moveToSource: 'उपलब्धमा फिर्ता सार्नुहोस्',
  remove: 'हटाउनुहोस्: {label}',
  selectAll: 'सबै चयन गर्नुहोस्',
  searchLabel: 'खोज्नुहोस्',
  noData: 'कुनै वस्तु छैन',
  noResults: 'केही मेल खाएन',
  previousPage: 'अघिल्लो पृष्ठ',
  nextPage: 'अर्को पृष्ठ',
});
