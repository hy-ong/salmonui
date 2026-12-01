// Northern Sotho (Sesotho sa Leboa) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Go fetla matlakala',
  firstPage: 'Letlakala la mathomo',
  previousPage: 'Letlakala le le fetilego',
  nextPage: 'Letlakala le le latelago',
  lastPage: 'Letlakala la mafelelo',
  previousPages: 'Matlakala a a fetilego',
  nextPages: 'Matlakala a a latelago',
  pageButton: 'Letlakala {page}',
  pageLabel: '',
  pagerInfo: '{page} go matlakala a {pageCount}',
  pagerInfoUnknown: 'Letlakala {page}',
  pagerItems: '(dilo: {count})',
  pageSize: 'Dilo ka letlakala',
  allItems: 'Tšohle',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Tsela ya go tsamaya',
  ellipsis: 'Bontšha dikarolo tše di utilwego tša tsela',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'sedikološi',
  slide: 'selaete',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} go ${total}` : `${index} go ${total}`),
  previous: 'Selaete se se fetilego',
  next: 'Selaete se se latelago',
  play: 'Thoma go bontšha diselaete ka go itirela',
  pause: 'Emiša go bontšha diselaete ka go itirela',
  indicators: 'Kgetha selaete se se tlago go bontšhwa',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Selaete ${index}: ${label}` : `Selaete ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Lepheko la thoko',
  toggle: 'Bula goba tswalela lepheko la thoko',
  collapse: 'Phutha lepheko la thoko',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Ga se kgapeletšo',
  invalid: 'Phošo',
  completed: 'E phethilwe',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Šuthiša dithebe morago',
  scrollForward: 'Šuthiša dithebe pele',
  moreTabs: 'Dithebe tše dingwe',
  close: 'Tswalela',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Tše dingwe',
  scrollBack: 'Šuthela morago',
  scrollForward: 'Šuthela pele',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'E a laiša…',
  loadError: 'Go laiša go paletšwe',
  retry: 'Leka gape',
  rename: 'Fetola leina: {label}',
  moved: 'E šuthišitšwe: {label}',
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Menyu ye kgolo',
});
