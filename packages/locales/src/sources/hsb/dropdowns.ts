// Upper Sorbian text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

const ITEMS: Partial<Record<Intl.LDMLPluralRule, string>> = { one: 'zapisk', two: 'zapiskaj', few: 'zapiski' };
const RESULTS: Partial<Record<Intl.LDMLPluralRule, string>> = { one: 'wuslědk', two: 'wuslědkaj', few: 'wuslědki' };

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Žane wuslědki',
  noData: 'Žane opcije',
  loading: 'Začituje so…',
  loadError: 'Naprašowanje njeje so poradźiło',
  retry: 'Hišće raz spytać',
  selectAll: 'Wšo wubrać',
  deselectAll: 'Wuběr zběhnyć',
  clear: 'Wuprózdnić',
  removeValue: (label: string): string => `Wotstronić: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `Wubrane: ${count} ${ITEMS[plural] ?? 'zapiskow'}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Žane wuslědki' : `${count} ${RESULTS[plural] ?? 'wuslědkow'}`),
  limitReached: (max: number): string => `Limit wuběra docpěty: ${max}`,
  search: 'Pytać',
  close: 'Začinić',
  toggle: 'Opcije pokazać',
  selectedValues: 'Wubrane hódnoty',
  create: (text: string): string => `„${text}“ přidać`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Začituje so…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Žane zapiski',
  noResults: 'Ničo namakane',
  loading: 'Začituje so…',
  loadError: 'Zapiski njedachu so začitać',
  retry: 'Hišće raz spytać',
  searchLabel: 'Pytać',
  selectAll: 'Wšo wubrać',
  resultCount: { zero: 'Žane wuslědki', one: '{count} wuslědk', two: '{count} wuslědkaj', few: '{count} wuslědki', other: '{count} wuslědkow' },
  selectionLimit: 'Limit wuběra docpěty: {max}',
  moved: '{label}: nowa pozicija {position} z {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Namjety',
  noResults: 'Žane wuslědki',
  loading: 'Začituje so…',
  loadError: 'Namjety njedachu so začitać',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'K dispoziciji',
  targetList: 'Wubrane',
  moveToTarget: 'K wubranym přesunyć',
  moveToSource: 'Wróćo k dispoziciji přesunyć',
  remove: 'Wotstronić: {label}',
  selectAll: 'Wšo wubrać',
  searchLabel: 'Pytać',
  noData: 'Žane zapiski',
  noResults: 'Ničo namakane',
  previousPage: 'Předchadna strona',
  nextPage: 'Přichodna strona',
});
