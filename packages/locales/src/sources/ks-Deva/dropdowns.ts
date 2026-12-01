// Kashmiri (Devanagari script) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'कांह नतीजॖ म्यूलनॖ',
  noData: 'कांह इख़्तियार नॖ',
  loading: 'लोड गछान…',
  loadError: 'दरख़ास्त नाकाम',
  retry: 'दुबारॖ कूशिश करुन',
  selectAll: 'सारी च़ारुन',
  deselectAll: 'इंतिख़ाब ख़तम करुन',
  clear: 'साफ़ करुन',
  removeValue: (label: string): string => `कडुन: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${count} ${plural === 'one' ? 'चीज़' : 'चीज़ॖ'} मुंतख़ब`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'कांह नतीजॖ नॖ' : `${count} नतीजॖ`),
  limitReached: (max: number): string => `इंतिख़ाबॖच हद (${max}) वॊच़`,
  search: 'छ़ांडुन',
  close: 'बंद करुन',
  toggle: 'इख़्तियार हावुन',
  selectedValues: 'मुंतख़ब क़ीमतॖ',
  create: (text: string): string => `शामिल करुन: “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'लोड गछान…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'कांह चीज़ नॖ',
  noResults: 'कांह नतीजॖ म्यूलनॖ',
  loading: 'लोड गछान…',
  loadError: 'चीज़ॖ लोड करनस मंज़ नाकाम',
  retry: 'दुबारॖ कूशिश करुन',
  searchLabel: 'छ़ांडुन',
  selectAll: 'सारी च़ारुन',
  resultCount: { zero: 'कांह नतीजॖ नॖ', one: '{count} नतीजॖ', other: '{count} नतीजॖ' },
  selectionLimit: { one: 'इंतिख़ाबॖच हद ({max}) वॊच़', other: 'इंतिख़ाबॖच हद ({max}) वॊच़' },
  moved: { one: '{label} गव जायि {position} प्यठ, कुल {count}', other: '{label} गव जायि {position} प्यठ, कुल {count}' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'तजवीज़',
  noResults: 'कांह नतीजॖ नॖ',
  loading: 'लोड गछान…',
  loadError: 'तजवीज़ लोड करनस मंज़ नाकाम',
});
