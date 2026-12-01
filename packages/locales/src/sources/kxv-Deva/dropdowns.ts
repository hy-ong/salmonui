// Kuvi (Devanagari script) text of the @salmonui/dropdowns families.
// Transcribed word by word from the Latin-script kxv pack.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
// Counts follow a label, so no noun has to agree with the number.
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'फल मिला नाइ',
  noData: 'बिकल्पा नाइ',
  loading: 'लोड चालु…',
  loadError: 'अनुरोध फेल',
  retry: 'पुनर चेस्टा किमु',
  selectAll: 'सबु बाछा किमु',
  deselectAll: 'सबु बाछा काढ़ा किमु',
  clear: 'सफा किमु',
  removeValue: (label: string): string => `काढ़ा किमु: ${label}`,
  selectedCount: (count: number): string => `बाछा: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'फल नाइ' : `फल: ${count}`),
  limitReached: (max: number): string => `बाछा सीमा सेसा: ${max}`,
  search: 'खोजा किमु',
  close: 'बंद किमु',
  toggle: 'बिकल्पा देखा किमु',
  selectedValues: 'बाछा मुल्या',
  create: (text: string): string => `जोड़ा किमु: “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'लोड चालु…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'जिनिस नाइ',
  noResults: 'मिलन मिला नाइ',
  loading: 'लोड चालु…',
  loadError: 'जिनिस लोड फेल',
  retry: 'पुनर चेस्टा किमु',
  searchLabel: 'खोजा किमु',
  selectAll: 'सबु बाछा किमु',
  resultCount: { zero: 'फल नाइ', other: 'फल: {count}' },
  selectionLimit: 'बाछा सीमा सेसा: {max}',
  moved: '{label}: घुंचा सेसा, स्थान {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'परामर्सा',
  noResults: 'फल नाइ',
  loading: 'लोड चालु…',
  loadError: 'परामर्सा लोड फेल',
});
