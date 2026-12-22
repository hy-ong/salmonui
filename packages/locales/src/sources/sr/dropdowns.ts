// Serbian (Cyrillic, Ekavian) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// "1 ставка", "2 ставке", "5 ставки": the participle agrees with the noun.
function selectedCount(count: number, plural: Intl.LDMLPluralRule): string {
  if (plural === 'one') return `Изабрана је ${count} ставка`;
  if (plural === 'few') return `Изабране су ${count} ставке`;
  return `Изабрано је ${count} ставки`;
}

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Нема резултата',
  noData: 'Нема опција',
  loading: 'Учитавање…',
  loadError: 'Захтев није успео',
  retry: 'Покушај поново',
  selectAll: 'Изабери све',
  deselectAll: 'Поништи цео избор',
  clear: 'Обриши',
  removeValue: (label: string): string => `Уклони: ${label}`,
  selectedCount,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    count === 0 ? 'Нема резултата' : `${count} ${plural === 'one' ? 'резултат' : 'резултата'}`,
  limitReached: (max: number): string => `Достигнут је највећи дозвољени број избора: ${max}`,
  search: 'Претражи',
  close: 'Затвори',
  toggle: 'Прикажи опције',
  selectedValues: 'Изабране вредности',
  create: (text: string): string => `Додај „${text}“`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Учитавање…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Нема ставки',
  noResults: 'Нема подударања',
  loading: 'Учитавање…',
  loadError: 'Учитавање ставки није успело',
  retry: 'Покушај поново',
  searchLabel: 'Претрага',
  selectAll: 'Изабери све',
  resultCount: {
    zero: 'Нема резултата',
    one: '{count} резултат',
    few: '{count} резултата',
    other: '{count} резултата',
  },
  selectionLimit: 'Достигнут је највећи дозвољени број избора: {max}',
  moved: '{label}: премештено на позицију {position} од {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Предлози',
  noResults: 'Нема резултата',
  loading: 'Учитавање…',
  loadError: 'Учитавање предлога није успело',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Доступне',
  targetList: 'Изабране',
  moveToTarget: 'Премести у изабране',
  moveToSource: 'Врати у доступне',
  remove: 'Уклони: {label}',
  selectAll: 'Изабери све',
  searchLabel: 'Претрага',
  noData: 'Нема ставки',
  noResults: 'Нема подударања',
  previousPage: 'Претходна страница',
  nextPage: 'Следећа страница',
});
