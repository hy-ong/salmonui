// Greek (polytonic) text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Σελιδοποίηση',
  firstPage: 'Πρώτη σελίδα',
  previousPage: 'Προηγούμενη σελίδα',
  nextPage: 'Ἑπόμενη σελίδα',
  lastPage: 'Τελευταία σελίδα',
  previousPages: 'Προηγούμενες σελίδες',
  nextPages: 'Ἑπόμενες σελίδες',
  pageButton: 'Σελίδα {page}',
  pageLabel: '',
  pagerInfo: 'Σελίδα {page} ἀπὸ {pageCount}',
  pagerInfoUnknown: 'Σελίδα {page}',
  pagerItems: { one: '(1 στοιχεῖο)', other: '({count} στοιχεῖα)' },
  pageSize: 'Στοιχεῖα ἀνὰ σελίδα',
  allItems: 'Ὅλα',
  goToPage: 'Μετάβαση στὴ σελίδα',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Διαδρομὴ πλοήγησης',
  ellipsis: 'Ἐμφάνιση κρυφῶν στοιχείων διαδρομῆς',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'καρουζέλ',
  slide: 'διαφάνεια',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} ἀπὸ ${total}` : `${index} ἀπὸ ${total}`),
  previous: 'Προηγούμενη διαφάνεια',
  next: 'Ἑπόμενη διαφάνεια',
  play: 'Ἔναρξη αὐτόματης προβολῆς διαφανειῶν',
  pause: 'Διακοπὴ αὐτόματης προβολῆς διαφανειῶν',
  indicators: 'Ἐπιλογὴ διαφάνειας γιὰ ἐμφάνιση',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Διαφάνεια ${index}: ${label}` : `Διαφάνεια ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Πλαϊνὴ γραμμή',
  toggle: 'Ἐναλλαγὴ πλαϊνῆς γραμμῆς',
  collapse: 'Σύμπτυξη πλαϊνῆς γραμμῆς',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Προαιρετικό',
  invalid: 'Σφάλμα',
  completed: 'Ὁλοκληρώθηκε',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Κύλιση καρτελῶν πρὸς τὰ πίσω',
  scrollForward: 'Κύλιση καρτελῶν πρὸς τὰ ἐμπρός',
  moreTabs: 'Περισσότερες καρτέλες',
  close: 'Κλείσιμο',
  addTab: 'Προσθήκη καρτέλας',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Περισσότερα',
  scrollBack: 'Κύλιση πρὸς τὰ πίσω',
  scrollForward: 'Κύλιση πρὸς τὰ ἐμπρός',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Φόρτωση…',
  loadError: 'Ἡ φόρτωση ἀπέτυχε',
  retry: 'Δοκιμὴ ξανά',
  rename: 'Μετονομασία: {label}',
  moved: { one: 'Μετακινήθηκε: {label}', other: 'Μετακινήθηκαν {count} στοιχεῖα' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Κύριο μενού',
});
