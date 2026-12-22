// Igbo text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Nhọrọ peeji',
  firstPage: 'Peeji mbụ',
  previousPage: 'Peeji bu ụzọ',
  nextPage: 'Peeji na-eso',
  lastPage: 'Peeji ikpeazụ',
  previousPages: 'Peeji ndị bu ụzọ',
  nextPages: 'Peeji ndị na-eso',
  pageButton: 'Peeji {page}',
  pageLabel: '',
  pagerInfo: 'Peeji {page} n’ime {pageCount}',
  pagerInfoUnknown: 'Peeji {page}',
  pagerItems: '(ihe {count})',
  pageSize: 'Ọnụọgụ ihe na peeji ọ bụla',
  allItems: 'Ha niile',
  goToPage: 'Gaa na peeji',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Ụzọ ruru peeji a',
  ellipsis: 'Gosi akụkụ ụzọ ndị zoro ezo',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'ihe ngosi slaịd',
  slide: 'slaịd',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} n’ime ${total}` : `${index} n’ime ${total}`),
  previous: 'Slaịd bu ụzọ',
  next: 'Slaịd na-eso',
  play: 'Malite ngosi slaịd na-aga n’onwe ya',
  pause: 'Kwụsị ngosi slaịd na-aga n’onwe ya',
  indicators: 'Họrọ slaịd a ga-egosi',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Slaịd ${index}: ${label}` : `Slaịd ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Ogwe akụkụ',
  toggle: 'Gosi ma ọ bụ zoo ogwe akụkụ',
  collapse: 'Pịachie ogwe akụkụ',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Ọ bụghị iwu',
  invalid: 'Njehie',
  completed: 'E mechala ya',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Pịgharịa taabụ azụ',
  scrollForward: 'Pịgharịa taabụ ihu',
  moreTabs: 'Taabụ ndị ọzọ',
  close: 'Mechie',
  addTab: 'Tinye taabụ',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Ndị ọzọ',
  scrollBack: 'Pịgharịa azụ',
  scrollForward: 'Pịgharịa ihu',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Na-ebunye…',
  loadError: 'E nweghị ike ibunye',
  retry: 'Nwaa ọzọ',
  rename: 'Gbanwee aha {label}',
  moved: { '=1': 'E bugharịala {label}', other: 'E bugharịala ihe {count}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Menu isi',
});
