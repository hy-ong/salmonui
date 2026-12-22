// it text of the @salmonui/dropdowns families (see ../it.ts).

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'Nessun risultato trovato',
  noData: 'Nessuna opzione',
  loading: 'Caricamento in corso…',
  loadError: 'Richiesta non riuscita',
  retry: 'Riprova',
  selectAll: 'Seleziona tutto',
  deselectAll: 'Deseleziona tutto',
  clear: 'Cancella',
  removeValue: (label: string): string => `Rimuovi ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    `${count} ${plural === 'one' ? 'elemento selezionato' : plural === 'many' ? 'di elementi selezionati' : 'elementi selezionati'}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    count === 0 ? 'Nessun risultato' : `${count} ${plural === 'one' ? 'risultato' : plural === 'many' ? 'di risultati' : 'risultati'}`,
  limitReached: (max: number): string => `Limite di selezione raggiunto: ${max}`,
  search: 'Cerca',
  close: 'Chiudi',
  toggle: 'Mostra opzioni',
  selectedValues: 'Valori selezionati',
  create: (text: string): string => `Aggiungi “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Caricamento in corso…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Nessun elemento',
  noResults: 'Nessuna corrispondenza trovata',
  loading: 'Caricamento in corso…',
  loadError: 'Impossibile caricare gli elementi',
  retry: 'Riprova',
  searchLabel: 'Cerca',
  selectAll: 'Seleziona tutto',
  resultCount: /* @__PURE__ */ Object.freeze({ zero: 'Nessun risultato', one: '{count} risultato', many: '{count} di risultati', other: '{count} risultati' }),
  selectionLimit: 'Limite di selezione raggiunto: {max}',
  moved: 'Nuova posizione: {label}, {position} di {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Suggerimenti',
  noResults: 'Nessun risultato',
  loading: 'Caricamento in corso…',
  loadError: 'Impossibile caricare i suggerimenti',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Disponibili',
  targetList: 'Selezionati',
  moveToTarget: 'Sposta nei selezionati',
  moveToSource: 'Sposta nei disponibili',
  remove: 'Rimuovi {label}',
  selectAll: 'Seleziona tutto',
  searchLabel: 'Cerca',
  noData: 'Nessun elemento',
  noResults: 'Nessuna corrispondenza trovata',
  previousPage: 'Pagina precedente',
  nextPage: 'Pagina successiva',
});
