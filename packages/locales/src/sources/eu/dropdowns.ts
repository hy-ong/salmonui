// Basque text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Ez da emaitzarik aurkitu',
  noData: 'Ez dago aukerarik',
  loading: 'Kargatzen…',
  loadError: 'Eskaerak huts egin du',
  retry: 'Saiatu berriro',
  selectAll: 'Hautatu dena',
  deselectAll: 'Desautatu dena',
  clear: 'Garbitu',
  removeValue: (label: string): string => `Kendu: ${label}`,
  selectedCount: (count: number): string => `${count} elementu hautatuta`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Emaitzarik ez' : `${count} emaitza`),
  limitReached: (max: number): string => `Hautapen-mugara iritsi zara (${max})`,
  search: 'Bilatu',
  close: 'Itxi',
  toggle: 'Erakutsi aukerak',
  selectedValues: 'Hautatutako balioak',
  create: (text: string): string => `Gehitu “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Kargatzen…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Ez dago elementurik',
  noResults: 'Ez da bat datorrenik aurkitu',
  loading: 'Kargatzen…',
  loadError: 'Ezin izan dira elementuak kargatu',
  retry: 'Saiatu berriro',
  searchLabel: 'Bilatu',
  selectAll: 'Hautatu dena',
  resultCount: { zero: 'Emaitzarik ez', one: 'Emaitza bat', other: '{count} emaitza' },
  selectionLimit: 'Hautapen-mugara iritsi zara ({max})',
  moved: '{label}: kokapen berria {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Iradokizunak',
  noResults: 'Emaitzarik ez',
  loading: 'Kargatzen…',
  loadError: 'Ezin izan dira iradokizunak kargatu',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Erabilgarriak',
  targetList: 'Hautatutakoak',
  moveToTarget: 'Eraman hautatutakoetara',
  moveToSource: 'Itzuli erabilgarrietara',
  remove: 'Kendu: {label}',
  selectAll: 'Hautatu dena',
  searchLabel: 'Bilatu',
  noData: 'Ez dago elementurik',
  noResults: 'Ez da bat datorrenik aurkitu',
  previousPage: 'Aurreko orria',
  nextPage: 'Hurrengo orria',
});
