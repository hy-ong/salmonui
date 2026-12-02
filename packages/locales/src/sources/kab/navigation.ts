// Kabyle text of the @salmonui/navigation families. Kabyle uses "one" for 0
// and 1, so that form keeps {count}.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Isebtar',
  firstPage: 'Asebter amezwaru',
  previousPage: 'Asebter yezrin',
  nextPage: 'Asebter d-iteddun',
  lastPage: 'Asebter aneggaru',
  previousPages: 'Isebtar yezrin',
  nextPages: 'Isebtar d-iteddun',
  pageButton: 'Asebter {page}',
  pageLabel: '',
  pagerInfo: 'Asebter {page} seg {pageCount}',
  pagerInfoUnknown: 'Asebter {page}',
  pagerItems: { one: '({count} n uferdis)', other: '({count} n yiferdisen)' },
  pageSize: 'Iferdisen deg usebter',
  allItems: 'Akk',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Abrid',
  ellipsis: 'Sken iḥricen yeffren n ubrid',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'askan n tesfifin',
  slide: 'tasfift',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} seg ${total}` : `${index} seg ${total}`),
  previous: 'Tasfift yezrin',
  next: 'Tasfift d-iteddun',
  play: 'Bdu askan awurman',
  pause: 'Seḥbes askan awurman',
  indicators: 'Fren tasfift ara d-yettwaskanen',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Tasfift ${index}: ${label}` : `Tasfift ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Afeggag adisan',
  toggle: 'Sken neɣ ffer afeggag adisan',
  collapse: 'Ḍfes afeggag adisan',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'D afrayan',
  invalid: 'Tuccḍa',
  completed: 'Yemmed',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Drurem accaren ɣer deffir',
  scrollForward: 'Drurem accaren ɣer zdat',
  moreTabs: 'Ugar n waccaren',
  close: 'Mdel',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Ugar',
  scrollBack: 'Drurem ɣer deffir',
  scrollForward: 'Drurem ɣer zdat',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Asali…',
  loadError: 'Asali ur yeddi ara',
  retry: 'Ɛreḍ tikkelt-nniḍen',
  rename: 'Snifel isem: {label}',
  moved: { one: 'Asmutti: {label}', other: 'Asmutti: {label}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Agejdan',
});
