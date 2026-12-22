// nl text of the @salmonui/dropdowns families (see ../nl.ts).

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'Geen resultaten gevonden',
  noData: 'Geen opties',
  loading: 'Laden…',
  loadError: 'De aanvraag is mislukt',
  retry: 'Opnieuw proberen',
  selectAll: 'Alles selecteren',
  deselectAll: 'Alles deselecteren',
  clear: 'Wissen',
  removeValue: (label: string): string => `${label} verwijderen`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${count} ${plural === 'one' ? 'item' : 'items'} geselecteerd`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Geen resultaten' : `${count} ${plural === 'one' ? 'resultaat' : 'resultaten'}`),
  limitReached: (max: number): string => `Selectielimiet van ${max} bereikt`,
  search: 'Zoeken',
  close: 'Sluiten',
  toggle: 'Opties weergeven',
  selectedValues: 'Geselecteerde waarden',
  create: (text: string): string => `‘${text}’ toevoegen`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Laden…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Geen items',
  noResults: 'Geen overeenkomsten gevonden',
  loading: 'Laden…',
  loadError: 'De items kunnen niet worden geladen',
  retry: 'Opnieuw proberen',
  searchLabel: 'Zoeken',
  selectAll: 'Alles selecteren',
  resultCount: /* @__PURE__ */ Object.freeze({ zero: 'Geen resultaten', one: '{count} resultaat', other: '{count} resultaten' }),
  selectionLimit: 'Selectielimiet van {max} bereikt',
  moved: '{label} verplaatst naar positie {position} van {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Suggesties',
  noResults: 'Geen resultaten',
  loading: 'Laden…',
  loadError: 'De suggesties kunnen niet worden geladen',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Beschikbaar',
  targetList: 'Geselecteerd',
  moveToTarget: 'Naar geselecteerd verplaatsen',
  moveToSource: 'Naar beschikbaar verplaatsen',
  remove: '{label} verwijderen',
  selectAll: 'Alles selecteren',
  searchLabel: 'Zoeken',
  noData: 'Geen items',
  noResults: 'Geen overeenkomsten gevonden',
  previousPage: 'Vorige pagina',
  nextPage: 'Volgende pagina',
});
