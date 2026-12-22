// Gujarati text of the @salmonui/dropdowns families. The plural form "one"
// covers 0 and 1, so it keeps the number.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'કોઈ પરિણામ મળ્યું નથી',
  noData: 'કોઈ વિકલ્પ નથી',
  loading: 'લોડ થઈ રહ્યું છે…',
  loadError: 'વિનંતી નિષ્ફળ થઈ',
  retry: 'ફરી પ્રયાસ કરો',
  selectAll: 'બધા પસંદ કરો',
  deselectAll: 'બધાની પસંદગી રદ કરો',
  clear: 'સાફ કરો',
  removeValue: (label: string): string => `દૂર કરો: ${label}`,
  selectedCount: (count: number): string => `${count} આઇટમ પસંદ કરી`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'કોઈ પરિણામ નથી' : `${count} ${plural === 'one' ? 'પરિણામ' : 'પરિણામો'}`),
  limitReached: (max: number): string => `પસંદગીની મર્યાદા (${max}) પૂરી થઈ`,
  search: 'શોધો',
  close: 'બંધ કરો',
  toggle: 'વિકલ્પો બતાવો',
  selectedValues: 'પસંદ કરેલાં મૂલ્યો',
  create: (text: string): string => `“${text}” ઉમેરો`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'લોડ થઈ રહ્યું છે…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'કોઈ આઇટમ નથી',
  noResults: 'કોઈ મેળ મળ્યો નથી',
  loading: 'લોડ થઈ રહ્યું છે…',
  loadError: 'આઇટમ લોડ કરી શકાઈ નથી',
  retry: 'ફરી પ્રયાસ કરો',
  searchLabel: 'શોધો',
  selectAll: 'બધા પસંદ કરો',
  resultCount: { zero: 'કોઈ પરિણામ નથી', one: '{count} પરિણામ', other: '{count} પરિણામો' },
  selectionLimit: 'પસંદગીની મર્યાદા ({max}) પૂરી થઈ',
  moved: 'ખસેડ્યું: {label}, {count}માંથી સ્થાન {position}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'સૂચનો',
  noResults: 'કોઈ પરિણામ નથી',
  loading: 'લોડ થઈ રહ્યું છે…',
  loadError: 'સૂચનો લોડ કરી શકાયાં નથી',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'ઉપલબ્ધ',
  targetList: 'પસંદ કરેલ',
  moveToTarget: 'પસંદ કરેલમાં ખસેડો',
  moveToSource: 'ઉપલબ્ધમાં પાછું ખસેડો',
  remove: 'દૂર કરો: {label}',
  selectAll: 'બધા પસંદ કરો',
  searchLabel: 'શોધો',
  noData: 'કોઈ આઇટમ નથી',
  noResults: 'કોઈ મેળ મળ્યો નથી',
  previousPage: 'પાછલું પેજ',
  nextPage: 'આગલું પેજ',
});
