// Romanian text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Nu s-a găsit niciun rezultat',
  noData: 'Nicio opțiune',
  loading: 'Se încarcă…',
  loadError: 'Solicitarea nu a reușit',
  retry: 'Reîncearcă',
  selectAll: 'Selectează tot',
  deselectAll: 'Deselectează tot',
  clear: 'Golește',
  removeValue: (label: string): string => `Elimină ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    plural === 'one' ? `${count} element selectat` : `${count} ${plural === 'few' ? '' : 'de '}elemente selectate`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    count === 0 ? 'Niciun rezultat' : `${count} ${plural === 'one' ? 'rezultat' : plural === 'few' ? 'rezultate' : 'de rezultate'}`,
  limitReached: (max: number): string => `Limita de selecție a fost atinsă (${max})`,
  search: 'Caută',
  close: 'Închide',
  toggle: 'Afișează opțiunile',
  selectedValues: 'Valori selectate',
  create: (text: string): string => `Adaugă „${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Se încarcă…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Niciun element',
  noResults: 'Nu s-a găsit nicio potrivire',
  loading: 'Se încarcă…',
  loadError: 'Elementele nu au putut fi încărcate',
  retry: 'Reîncearcă',
  searchLabel: 'Caută',
  selectAll: 'Selectează tot',
  resultCount: { zero: 'Niciun rezultat', one: '1 rezultat', few: '{count} rezultate', other: '{count} de rezultate' },
  selectionLimit: 'Limita de selecție a fost atinsă ({max})',
  moved: 'Element mutat: {label}, poziția {position} din {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Sugestii',
  noResults: 'Niciun rezultat',
  loading: 'Se încarcă…',
  loadError: 'Sugestiile nu au putut fi încărcate',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Disponibile',
  targetList: 'Selectate',
  moveToTarget: 'Mută la selectate',
  moveToSource: 'Mută la disponibile',
  remove: 'Elimină {label}',
  selectAll: 'Selectează tot',
  searchLabel: 'Caută',
  noData: 'Niciun element',
  noResults: 'Nu s-a găsit nicio potrivire',
  previousPage: 'Pagina anterioară',
  nextPage: 'Pagina următoare',
});
