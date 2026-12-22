// Greek (monotonic) text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Σελιδοποίηση',
  firstPage: 'Πρώτη σελίδα',
  previousPage: 'Προηγούμενη σελίδα',
  nextPage: 'Επόμενη σελίδα',
  lastPage: 'Τελευταία σελίδα',
  previousPages: 'Προηγούμενες σελίδες',
  nextPages: 'Επόμενες σελίδες',
  pageButton: 'Σελίδα {page}',
  pageLabel: '',
  pagerInfo: 'Σελίδα {page} από {pageCount}',
  pagerInfoUnknown: 'Σελίδα {page}',
  pagerItems: { one: '(1 στοιχείο)', other: '({count} στοιχεία)' },
  pageSize: 'Στοιχεία ανά σελίδα',
  allItems: 'Όλα',
  goToPage: 'Μετάβαση στη σελίδα',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Διαδρομή πλοήγησης',
  ellipsis: 'Εμφάνιση κρυφών στοιχείων διαδρομής',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'καρουζέλ',
  slide: 'διαφάνεια',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} από ${total}` : `${index} από ${total}`),
  previous: 'Προηγούμενη διαφάνεια',
  next: 'Επόμενη διαφάνεια',
  play: 'Έναρξη αυτόματης προβολής διαφανειών',
  pause: 'Διακοπή αυτόματης προβολής διαφανειών',
  indicators: 'Επιλογή διαφάνειας για εμφάνιση',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Διαφάνεια ${index}: ${label}` : `Διαφάνεια ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Πλαϊνή γραμμή',
  toggle: 'Εναλλαγή πλαϊνής γραμμής',
  collapse: 'Σύμπτυξη πλαϊνής γραμμής',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Προαιρετικό',
  invalid: 'Σφάλμα',
  completed: 'Ολοκληρώθηκε',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Κύλιση καρτελών προς τα πίσω',
  scrollForward: 'Κύλιση καρτελών προς τα εμπρός',
  moreTabs: 'Περισσότερες καρτέλες',
  close: 'Κλείσιμο',
  addTab: 'Προσθήκη καρτέλας',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Περισσότερα',
  scrollBack: 'Κύλιση προς τα πίσω',
  scrollForward: 'Κύλιση προς τα εμπρός',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Φόρτωση…',
  loadError: 'Η φόρτωση απέτυχε',
  retry: 'Δοκιμή ξανά',
  rename: 'Μετονομασία: {label}',
  moved: { one: 'Μετακινήθηκε: {label}', other: 'Μετακινήθηκαν {count} στοιχεία' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Κύριο μενού',
});
