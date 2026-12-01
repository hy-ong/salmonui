// Bodo text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'जेबो फिथाइ मोनाखै',
  noData: 'सायखनो जेबो गैया',
  loading: 'लोड जादों…',
  loadError: 'आरज फेल जाबाय',
  retry: 'फिन नाजा',
  selectAll: 'गासैबो सायख',
  deselectAll: 'गासैबो सायखनाय बोखार',
  clear: 'सिखार',
  removeValue: (label: string): string => `बोखार: ${label}`,
  selectedCount: (count: number): string => `सायखनाय मुवा: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'फिथाइ गैया' : `फिथाइ: ${count}`),
  limitReached: (max: number): string => `सायखनायनि सीमाआव पौबाय: ${max}`,
  search: 'नागिर',
  close: 'बन्द खालाम',
  toggle: 'सायखनायफोर दिन्थि',
  selectedValues: 'सायखनाय बेसेनफोर',
  create: (text: string): string => `दाजाब: “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'लोड जादों…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'मुवा गैया',
  noResults: 'जेबो गोरोबनाय मोनाखै',
  loading: 'लोड जादों…',
  loadError: 'मुवाफोर लोड खालामनो हायाखै',
  retry: 'फिन नाजा',
  searchLabel: 'नागिर',
  selectAll: 'गासैबो सायख',
  resultCount: { zero: 'फिथाइ गैया', one: 'फिथाइ: {count}', other: 'फिथाइ: {count}' },
  selectionLimit: 'सायखनायनि सीमाआव पौबाय: {max}',
  moved: 'होखांजाबाय: {label}। जायगा {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'बुथायनायफोर',
  noResults: 'फिथाइ गैया',
  loading: 'लोड जादों…',
  loadError: 'बुथायनायफोर लोड खालामनो हायाखै',
});
