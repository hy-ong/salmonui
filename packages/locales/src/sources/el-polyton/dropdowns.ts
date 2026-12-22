// Greek (polytonic) text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Δὲν βρέθηκαν ἀποτελέσματα',
  noData: 'Δὲν ὑπάρχουν ἐπιλογές',
  loading: 'Φόρτωση…',
  loadError: 'Τὸ αἴτημα ἀπέτυχε',
  retry: 'Δοκιμὴ ξανά',
  selectAll: 'Ἐπιλογὴ ὅλων',
  deselectAll: 'Ἀποεπιλογὴ ὅλων',
  clear: 'Ἀπαλοιφή',
  removeValue: (label: string): string => `Κατάργηση: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => (plural === 'one' ? `Ἐπιλέχθηκε ${count} στοιχεῖο` : `Ἐπιλέχθηκαν ${count} στοιχεῖα`),
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Κανένα ἀποτέλεσμα' : `${count} ${plural === 'one' ? 'ἀποτέλεσμα' : 'ἀποτελέσματα'}`),
  limitReached: (max: number): string => `Συμπληρώθηκε τὸ ὅριο ἐπιλογῶν: ${max}`,
  search: 'Ἀναζήτηση',
  close: 'Κλείσιμο',
  toggle: 'Ἐμφάνιση ἐπιλογῶν',
  selectedValues: 'Ἐπιλεγμένες τιμές',
  create: (text: string): string => `Προσθήκη «${text}»`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Φόρτωση…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Δὲν ὑπάρχουν στοιχεῖα',
  noResults: 'Δὲν βρέθηκαν ἀποτελέσματα',
  loading: 'Φόρτωση…',
  loadError: 'Ἡ φόρτωση τῶν στοιχείων ἀπέτυχε',
  retry: 'Δοκιμὴ ξανά',
  searchLabel: 'Ἀναζήτηση',
  selectAll: 'Ἐπιλογὴ ὅλων',
  resultCount: { zero: 'Κανένα ἀποτέλεσμα', one: '1 ἀποτέλεσμα', other: '{count} ἀποτελέσματα' },
  selectionLimit: 'Συμπληρώθηκε τὸ ὅριο ἐπιλογῶν: {max}',
  moved: 'Μετακίνηση: {label}, θέση {position} ἀπὸ {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Προτάσεις',
  noResults: 'Κανένα ἀποτέλεσμα',
  loading: 'Φόρτωση…',
  loadError: 'Δὲν ἦταν δυνατὴ ἡ φόρτωση τῶν προτάσεων',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Διαθέσιμα',
  targetList: 'Ἐπιλεγμένα',
  moveToTarget: 'Μετακίνηση στὰ ἐπιλεγμένα',
  moveToSource: 'Μετακίνηση στὰ διαθέσιμα',
  remove: 'Κατάργηση: {label}',
  selectAll: 'Ἐπιλογὴ ὅλων',
  searchLabel: 'Ἀναζήτηση',
  noData: 'Δὲν ὑπάρχουν στοιχεῖα',
  noResults: 'Δὲν βρέθηκαν ἀποτελέσματα',
  previousPage: 'Προηγούμενη σελίδα',
  nextPage: 'Ἑπόμενη σελίδα',
});
