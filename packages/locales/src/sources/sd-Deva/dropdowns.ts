// Sindhi (Devanagari script) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'कोबि नतीजो न मिलियो',
  noData: 'कोबि इख़्तियारु नाहे',
  loading: 'लोड थी रहियो आहे…',
  loadError: 'दरख़्वास्त नाकाम थी',
  retry: 'ॿीहर कोशिश करियो',
  selectAll: 'सभु चूंडियो',
  deselectAll: 'सभिनी जी चूंड ख़तम करियो',
  clear: 'साफ़ करियो',
  removeValue: (label: string): string => `हटायो: ${label}`,
  selectedCount: (count: number): string => `चूंडियल: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'कोबि नतीजो नाहे' : `${count} ${plural === 'one' ? 'नतीजो' : 'नतीजा'}`),
  limitReached: (max: number): string => `चूंड जी हद पूरी थी वेई: ${max}`,
  search: 'ॻोल्हा',
  close: 'बंद करियो',
  toggle: 'इख़्तियार ॾेखारियो',
  selectedValues: 'चूंडियल क़दुर',
  create: (text: string): string => `शामिल करियो: “${text}”`,
});

export const select = dropdown;

export const combobox = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'लोड थी रहियो आहे…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'कोबि आइटमु नाहे',
  noResults: 'कोबि नतीजो न मिलियो',
  loading: 'लोड थी रहियो आहे…',
  loadError: 'आइटम लोड न थी सघिया',
  retry: 'ॿीहर कोशिश करियो',
  searchLabel: 'ॻोल्हा',
  selectAll: 'सभु चूंडियो',
  resultCount: { zero: 'कोबि नतीजो नाहे', one: '{count} नतीजो', other: '{count} नतीजा' },
  selectionLimit: 'चूंड जी हद पूरी थी वेई: {max}',
  moved: '{label}: नईं जाइ {position}, कुलु {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'तजवीज़ूं',
  noResults: 'कोबि नतीजो नाहे',
  loading: 'लोड थी रहियो आहे…',
  loadError: 'तजवीज़ूं लोड न थी सघियूं',
});
