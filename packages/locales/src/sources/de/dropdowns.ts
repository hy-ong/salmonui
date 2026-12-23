// de text of the @salmonui/dropdowns families (see ../de.ts).

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'Keine Ergebnisse gefunden',
  noData: 'Keine Optionen',
  loading: 'Wird geladen…',
  loadError: 'Anfrage fehlgeschlagen',
  retry: 'Erneut versuchen',
  selectAll: 'Alle auswählen',
  deselectAll: 'Auswahl aufheben',
  clear: 'Leeren',
  removeValue: (label: string): string => `${label} entfernen`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${count} ${plural === 'one' ? 'Element' : 'Elemente'} ausgewählt`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Keine Ergebnisse' : `${count} ${plural === 'one' ? 'Ergebnis' : 'Ergebnisse'}`),
  limitReached: (max: number): string => `Auswahllimit von ${max} erreicht`,
  search: 'Suchen',
  close: 'Schließen',
  toggle: 'Optionen anzeigen',
  selectedValues: 'Ausgewählte Werte',
  create: (text: string): string => `„${text}“ hinzufügen`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Wird geladen…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Keine Elemente',
  noResults: 'Keine Treffer gefunden',
  loading: 'Wird geladen…',
  loadError: 'Die Elemente konnten nicht geladen werden',
  retry: 'Erneut versuchen',
  searchLabel: 'Suchen',
  selectAll: 'Alle auswählen',
  resultCount: /* @__PURE__ */ Object.freeze({ zero: 'Keine Ergebnisse', one: '{count} Ergebnis', other: '{count} Ergebnisse' }),
  selectionLimit: 'Auswahllimit von {max} erreicht',
  moved: '{label} an Position {position} von {count} verschoben',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Vorschläge',
  noResults: 'Keine Ergebnisse',
  loading: 'Wird geladen…',
  loadError: 'Die Vorschläge konnten nicht geladen werden',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Verfügbar',
  targetList: 'Ausgewählt',
  moveToTarget: 'Zur Auswahl verschieben',
  moveToSource: 'Zurück zu den Verfügbaren verschieben',
  remove: '{label} entfernen',
  selectAll: 'Alle auswählen',
  searchLabel: 'Suchen',
  noData: 'Keine Elemente',
  noResults: 'Keine Treffer gefunden',
  previousPage: 'Vorherige Seite',
  nextPage: 'Nächste Seite',
});
