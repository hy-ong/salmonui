// Punjabi (Gurmukhi) text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'ਕੋਈ ਨਤੀਜਾ ਨਹੀਂ ਮਿਲਿਆ',
  noData: 'ਕੋਈ ਵਿਕਲਪ ਨਹੀਂ',
  loading: 'ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ…',
  loadError: 'ਬੇਨਤੀ ਅਸਫਲ ਰਹੀ',
  retry: 'ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ',
  selectAll: 'ਸਭ ਚੁਣੋ',
  deselectAll: 'ਸਭ ਦੀ ਚੋਣ ਹਟਾਓ',
  clear: 'ਸਾਫ਼ ਕਰੋ',
  removeValue: (label: string): string => `ਹਟਾਓ: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${count} ${plural === 'one' ? 'ਆਈਟਮ ਚੁਣੀ ਗਈ' : 'ਆਈਟਮਾਂ ਚੁਣੀਆਂ ਗਈਆਂ'}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'ਕੋਈ ਨਤੀਜਾ ਨਹੀਂ' : `${count} ${plural === 'one' ? 'ਨਤੀਜਾ' : 'ਨਤੀਜੇ'}`),
  limitReached: (max: number): string => `ਚੋਣ ਦੀ ਸੀਮਾ (${max}) ਪੂਰੀ ਹੋ ਗਈ`,
  search: 'ਖੋਜੋ',
  close: 'ਬੰਦ ਕਰੋ',
  toggle: 'ਵਿਕਲਪ ਦਿਖਾਓ',
  selectedValues: 'ਚੁਣੇ ਗਏ ਮੁੱਲ',
  create: (text: string): string => `“${text}” ਸ਼ਾਮਲ ਕਰੋ`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'ਕੋਈ ਆਈਟਮ ਨਹੀਂ',
  noResults: 'ਕੋਈ ਮੇਲ ਨਹੀਂ ਮਿਲਿਆ',
  loading: 'ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ…',
  loadError: 'ਆਈਟਮਾਂ ਲੋਡ ਨਹੀਂ ਹੋ ਸਕੀਆਂ',
  retry: 'ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ',
  searchLabel: 'ਖੋਜੋ',
  selectAll: 'ਸਭ ਚੁਣੋ',
  resultCount: { zero: 'ਕੋਈ ਨਤੀਜਾ ਨਹੀਂ', one: '{count} ਨਤੀਜਾ', other: '{count} ਨਤੀਜੇ' },
  selectionLimit: 'ਚੋਣ ਦੀ ਸੀਮਾ ({max}) ਪੂਰੀ ਹੋ ਗਈ',
  moved: '{label}: ਨਵੀਂ ਸਥਿਤੀ {count} ਵਿੱਚੋਂ {position}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'ਸੁਝਾਅ',
  noResults: 'ਕੋਈ ਨਤੀਜਾ ਨਹੀਂ',
  loading: 'ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ…',
  loadError: 'ਸੁਝਾਅ ਲੋਡ ਨਹੀਂ ਹੋ ਸਕੇ',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'ਉਪਲਬਧ',
  targetList: 'ਚੁਣੇ ਗਏ',
  moveToTarget: 'ਚੁਣੇ ਗਏ ਵਿੱਚ ਲਿਜਾਓ',
  moveToSource: 'ਉਪਲਬਧ ਵਿੱਚ ਵਾਪਸ ਲਿਜਾਓ',
  remove: 'ਹਟਾਓ: {label}',
  selectAll: 'ਸਭ ਚੁਣੋ',
  searchLabel: 'ਖੋਜੋ',
  noData: 'ਕੋਈ ਆਈਟਮ ਨਹੀਂ',
  noResults: 'ਕੋਈ ਮੇਲ ਨਹੀਂ ਮਿਲਿਆ',
  previousPage: 'ਪਿਛਲਾ ਸਫ਼ਾ',
  nextPage: 'ਅਗਲਾ ਸਫ਼ਾ',
});
