// Greek (monotonic) text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Δεν βρέθηκαν αποτελέσματα',
  noData: 'Δεν υπάρχουν επιλογές',
  loading: 'Φόρτωση…',
  loadError: 'Το αίτημα απέτυχε',
  retry: 'Δοκιμή ξανά',
  selectAll: 'Επιλογή όλων',
  deselectAll: 'Αποεπιλογή όλων',
  clear: 'Απαλοιφή',
  removeValue: (label: string): string => `Κατάργηση: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => (plural === 'one' ? `Επιλέχθηκε ${count} στοιχείο` : `Επιλέχθηκαν ${count} στοιχεία`),
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Κανένα αποτέλεσμα' : `${count} ${plural === 'one' ? 'αποτέλεσμα' : 'αποτελέσματα'}`),
  limitReached: (max: number): string => `Συμπληρώθηκε το όριο επιλογών: ${max}`,
  search: 'Αναζήτηση',
  close: 'Κλείσιμο',
  toggle: 'Εμφάνιση επιλογών',
  selectedValues: 'Επιλεγμένες τιμές',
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
  noData: 'Δεν υπάρχουν στοιχεία',
  noResults: 'Δεν βρέθηκαν αποτελέσματα',
  loading: 'Φόρτωση…',
  loadError: 'Η φόρτωση των στοιχείων απέτυχε',
  retry: 'Δοκιμή ξανά',
  searchLabel: 'Αναζήτηση',
  selectAll: 'Επιλογή όλων',
  resultCount: { zero: 'Κανένα αποτέλεσμα', one: '1 αποτέλεσμα', other: '{count} αποτελέσματα' },
  selectionLimit: 'Συμπληρώθηκε το όριο επιλογών: {max}',
  moved: 'Μετακίνηση: {label}, θέση {position} από {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Προτάσεις',
  noResults: 'Κανένα αποτέλεσμα',
  loading: 'Φόρτωση…',
  loadError: 'Δεν ήταν δυνατή η φόρτωση των προτάσεων',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Διαθέσιμα',
  targetList: 'Επιλεγμένα',
  moveToTarget: 'Μετακίνηση στα επιλεγμένα',
  moveToSource: 'Μετακίνηση στα διαθέσιμα',
  remove: 'Κατάργηση: {label}',
  selectAll: 'Επιλογή όλων',
  searchLabel: 'Αναζήτηση',
  noData: 'Δεν υπάρχουν στοιχεία',
  noResults: 'Δεν βρέθηκαν αποτελέσματα',
  previousPage: 'Προηγούμενη σελίδα',
  nextPage: 'Επόμενη σελίδα',
});
