// Classical Syriac text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
// After a number other than 1 the noun takes its plural form.
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'ܠܐ ܐܫܬܟܚ ܡܕܡ',
  noData: 'ܠܝܬ ܓܒܝ̈ܬܐ',
  loading: 'ܡܬܛܥܢ…',
  loadError: 'ܒܥܘܬܐ ܠܐ ܐܨܠܚܬ',
  retry: 'ܢܣܝ ܬܘܒ',
  selectAll: 'ܓܒܝ ܟܠܗܘܢ',
  deselectAll: 'ܫܪܝ ܟܠ ܓܒܝܬܐ',
  clear: 'ܕܟܝ',
  removeValue: (label: string): string => `ܫܩܘܠ: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => (plural === 'one' ? `${count} ܨܒܘܬܐ ܓܒܝܬܐ` : `${count} ܨܒܘ̈ܬܐ ܓܒܝ̈ܬܐ`),
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'ܠܝܬ ܦܐܪ̈ܐ' : plural === 'one' ? `${count} ܦܐܪܐ` : `${count} ܦܐܪ̈ܐ`),
  limitReached: (max: number): string => `ܬܚܘܡܐ ܕܓܒܝܬܐ ܡܛܐ: ${max}`,
  search: 'ܒܨܝ',
  close: 'ܐܚܘܕ',
  toggle: 'ܚܘܝ ܓܒܝ̈ܬܐ',
  selectedValues: 'ܛܝܡ̈ܐ ܓܒܝ̈ܐ',
  create: (text: string): string => `ܐܘܣܦ: «${text}»`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'ܡܬܛܥܢ…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'ܠܝܬ ܨܒܘ̈ܬܐ',
  noResults: 'ܠܐ ܐܫܬܟܚ ܡܕܡ ܕܫܘܐ',
  loading: 'ܡܬܛܥܢ…',
  loadError: 'ܨܒܘ̈ܬܐ ܠܐ ܐܬܛܥܢ̈',
  retry: 'ܢܣܝ ܬܘܒ',
  searchLabel: 'ܒܨܝ',
  selectAll: 'ܓܒܝ ܟܠܗܘܢ',
  resultCount: { zero: 'ܠܝܬ ܦܐܪ̈ܐ', one: '{count} ܦܐܪܐ', other: '{count} ܦܐܪ̈ܐ' },
  selectionLimit: 'ܬܚܘܡܐ ܕܓܒܝܬܐ ܡܛܐ: {max}',
  moved: '{label} ܐܫܬܢܝ ܠܕܘܟܬܐ {position} ܡܢ {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'ܡܠܟ̈ܐ',
  noResults: 'ܠܝܬ ܦܐܪ̈ܐ',
  loading: 'ܡܬܛܥܢ…',
  loadError: 'ܡܠܟ̈ܐ ܠܐ ܐܬܛܥܢܘ',
});
