// Somali text of the @salmonui/navigation families. "Shay" (item) keeps one
// form after every number.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Bogagga',
  firstPage: 'Bogga ugu horreeya',
  previousPage: 'Bogga ka horreeya',
  nextPage: 'Bogga xiga',
  lastPage: 'Bogga ugu dambeeya',
  previousPages: 'Bogagga ka horreeya',
  nextPages: 'Bogagga xiga',
  pageButton: 'Bogga {page}',
  pageLabel: '',
  pagerInfo: 'Bogga {page} ee {pageCount}',
  pagerInfoUnknown: 'Bogga {page}',
  pagerItems: '({count} shay)',
  pageSize: 'Tirada shay ee boggiiba',
  allItems: 'Dhammaan',
  goToPage: 'U gudub bogga',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Jidka bogga',
  ellipsis: 'Muuji qaybaha jidka ee qarsoon',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'sawirro isdabajoog ah',
  slide: 'bogga bandhigga',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} ee ${total}` : `${index} ee ${total}`),
  previous: 'Bogga bandhigga ee ka horreeya',
  next: 'Bogga bandhigga ee xiga',
  play: 'Bilow bandhigga tooska ah',
  pause: 'Jooji bandhigga tooska ah',
  indicators: 'Dooro bogga bandhigga ee la muujinayo',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Bogga bandhigga ${index}: ${label}` : `Bogga bandhigga ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Dhinaca bogga',
  toggle: 'Muuji ama qari dhinaca bogga',
  collapse: 'Laab dhinaca bogga',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Ikhtiyaari',
  invalid: 'Khalad',
  completed: 'Waa la dhammeeyay',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Tababka gadaal u dhaqaaji',
  scrollForward: 'Tababka hore u dhaqaaji',
  moreTabs: 'Tabab kale',
  close: 'Xir',
  addTab: 'Ku dar tab',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Wax kale',
  scrollBack: 'Gadaal u dhaqaaq',
  scrollForward: 'Hore u dhaqaaq',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Waa la soo rarayaa…',
  loadError: 'Waa la soo rari waayay',
  retry: 'Isku day mar kale',
  rename: 'Magaca beddel: {label}',
  moved: { '=1': 'La dhaqaajiyay: {label}', one: '{count} shay oo la dhaqaajiyay', other: '{count} shay oo la dhaqaajiyay' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Liiska ugu weyn',
});
