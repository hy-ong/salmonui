// Swiss German text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Kei Resultat gfunde',
  noData: 'Kei Optione',
  loading: 'Am Lade…',
  loadError: 'D Aafrog isch fählgschlage',
  retry: 'Nomal probiere',
  selectAll: 'Alli uuswääle',
  deselectAll: 'Uuswaal ufhebe',
  clear: 'Lösche',
  removeValue: (label: string): string => `${label} entferne`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => (plural === 'one' ? `${count} Iitrag uusgwäält` : `${count} Iiträg uusgwäält`),
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Kei Resultat' : `${count} Resultat`),
  limitReached: (max: number): string => `Uuswaalgränze vo ${max} erreicht`,
  search: 'Sueche',
  close: 'Schliesse',
  toggle: 'Optione aazeige',
  selectedValues: 'Uusgwäälti Wärt',
  create: (text: string): string => `«${text}» hinzuefüege`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Am Lade…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Kei Iiträg',
  noResults: 'Kei Träffer gfunde',
  loading: 'Am Lade…',
  loadError: 'D Iiträg händ nöd chöne glade wärde',
  retry: 'Nomal probiere',
  searchLabel: 'Sueche',
  selectAll: 'Alli uuswääle',
  resultCount: { zero: 'Kei Resultat', one: '1 Resultat', other: '{count} Resultat' },
  selectionLimit: { one: 'Uuswaalgränze vo {max} erreicht', other: 'Uuswaalgränze vo {max} erreicht' },
  moved: { one: '{label}: neui Position {position} vo {count}', other: '{label}: neui Position {position} vo {count}' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Vorschläg',
  noResults: 'Kei Resultat',
  loading: 'Am Lade…',
  loadError: 'D Vorschläg händ nöd chöne glade wärde',
});
