// Bosnian (Cyrillic) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Нема пронађених резултата',
  noData: 'Нема опција',
  loading: 'Учитавање…',
  loadError: 'Захтјев није успио',
  retry: 'Покушај поново',
  selectAll: 'Одабери све',
  deselectAll: 'Поништи одабир свега',
  clear: 'Обриши',
  removeValue: (label: string): string => `Уклони: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    plural === 'one' ? `Одабрана је ${count} ставка` : plural === 'few' ? `Одабране су ${count} ставке` : `Одабрано је ${count} ставки`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Нема резултата' : `${count} ${plural === 'one' ? 'резултат' : 'резултата'}`),
  limitReached: (max: number): string => `Достигнуто је ограничење одабира: ${max}`,
  search: 'Претражи',
  close: 'Затвори',
  toggle: 'Прикажи опције',
  selectedValues: 'Одабране вриједности',
  create: (text: string): string => `Додај „${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Учитавање…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Нема ставки',
  noResults: 'Нема подударања',
  loading: 'Учитавање…',
  loadError: 'Учитавање ставки није успјело',
  retry: 'Покушај поново',
  searchLabel: 'Претражи',
  selectAll: 'Одабери све',
  resultCount: { zero: 'Нема резултата', one: '{count} резултат', few: '{count} резултата', other: '{count} резултата' },
  selectionLimit: 'Достигнуто је ограничење одабира: {max}',
  moved: 'Помјерено: {label}, позиција {position} од {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Приједлози',
  noResults: 'Нема резултата',
  loading: 'Учитавање…',
  loadError: 'Учитавање приједлога није успјело',
});
