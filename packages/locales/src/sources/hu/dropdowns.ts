// Hungarian text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Nincs találat',
  noData: 'Nincsenek választási lehetőségek',
  loading: 'Betöltés…',
  loadError: 'A kérés sikertelen',
  retry: 'Újra',
  selectAll: 'Az összes kijelölése',
  deselectAll: 'Az összes kijelölés megszüntetése',
  clear: 'Törlés',
  removeValue: (label: string): string => `Eltávolítás: ${label}`,
  selectedCount: (count: number): string => `${count} elem kijelölve`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Nincs találat' : `${count} találat`),
  limitReached: (max: number): string => `Elérte a kijelölhető elemek maximális számát: ${max}`,
  search: 'Keresés',
  close: 'Bezárás',
  toggle: 'Lehetőségek megjelenítése',
  selectedValues: 'Kijelölt értékek',
  create: (text: string): string => `Hozzáadás: „${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Betöltés…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Nincsenek elemek',
  noResults: 'Nincs találat',
  loading: 'Betöltés…',
  loadError: 'Nem sikerült betölteni az elemeket',
  retry: 'Újra',
  searchLabel: 'Keresés',
  selectAll: 'Az összes kijelölése',
  resultCount: { zero: 'Nincs találat', one: '1 találat', other: '{count} találat' },
  selectionLimit: 'Elérte a kijelölhető elemek maximális számát: {max}',
  moved: '{label} áthelyezve, új hely: {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Javaslatok',
  noResults: 'Nincs találat',
  loading: 'Betöltés…',
  loadError: 'Nem sikerült betölteni a javaslatokat',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Elérhető',
  targetList: 'Kijelölt',
  moveToTarget: 'Áthelyezés a kijelöltekhez',
  moveToSource: 'Visszahelyezés az elérhetőkhöz',
  remove: 'Eltávolítás: {label}',
  selectAll: 'Az összes kijelölése',
  searchLabel: 'Keresés',
  noData: 'Nincsenek elemek',
  noResults: 'Nincs találat',
  previousPage: 'Előző oldal',
  nextPage: 'Következő oldal',
});
