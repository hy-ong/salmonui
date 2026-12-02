// Chechen text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
// Counts use "label: number", so they need no plural forms.
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'ХӀумма а ца карийна',
  noData: 'Харжамаш бац',
  loading: 'Чуйоккхуш…',
  loadError: 'Запрос кхочуш ца хилла',
  retry: 'Юха а хьажа',
  selectAll: 'Массо а харжа',
  deselectAll: 'Массо а харжар дӀадаккха',
  clear: 'ЦӀанде',
  removeValue: (label: string): string => `ДӀадаккха: ${label}`,
  selectedCount: (count: number): string => `Харжина: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'ХӀумма а ца карийна' : `Карийна: ${count}`),
  limitReached: (max: number): string => `Харжаран доза кхаьчна: ${max}`,
  search: 'Лахар',
  close: 'ДӀакъовла',
  toggle: 'Харжамаш гайта',
  selectedValues: 'Харжина маьӀнаш',
  create: (text: string): string => `ТӀетоха: «${text}»`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Чуйоккхуш…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Элементаш бац',
  noResults: 'Цхьа а ца карийна',
  loading: 'Чуйоккхуш…',
  loadError: 'Элементаш чуяхка ца делира',
  retry: 'Юха а хьажа',
  searchLabel: 'Лахар',
  selectAll: 'Массо а харжа',
  resultCount: { one: 'Карийна: {count}', other: 'Карийна: {count}' },
  selectionLimit: { one: 'Харжаран доза кхаьчна: {max}', other: 'Харжаран доза кхаьчна: {max}' },
  moved: { one: '{label}: меттиг хийцина, {position} / {count}', other: '{label}: меттиг хийцина, {position} / {count}' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Хьехамаш',
  noResults: 'ХӀумма а ца карийна',
  loading: 'Чуйоккхуш…',
  loadError: 'Хьехамаш чуяхка ца делира',
});
