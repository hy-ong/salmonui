// Zhuang (Standard Zhuang, Latin orthography) text of the @salmonui/navigation
// families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Faen mbaw',
  firstPage: "Mbaw daih'it",
  previousPage: 'Mbaw gonq',
  nextPage: 'Mbaw laeng',
  lastPage: 'Mbaw doeklaeng',
  previousPages: 'Gij mbaw gonq',
  nextPages: 'Gij mbaw laeng',
  pageButton: 'Mbaw daih {page}',
  pageLabel: '',
  pagerInfo: 'Mbaw daih {page}, gungh {pageCount} mbaw',
  pagerInfoUnknown: 'Mbaw daih {page}',
  pagerItems: { other: '(gungh {count} hangh)' },
  pageSize: 'Hangh soq moix mbaw',
  allItems: 'Cienzbouh',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Roen yawj',
  ellipsis: 'Yienh gij roen ndoj',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'doz lwnz',
  slide: 'mbaw doz',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, daih ${index}, gungh ${total}` : `Daih ${index}, gungh ${total}`),
  previous: 'Mbaw doz gonq',
  next: 'Mbaw doz laeng',
  play: 'Haidaeuz gag lwnz',
  pause: 'Dingz gag lwnz',
  indicators: 'Genj mbaw doz yienh',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Mbaw doz ${index}: ${label}` : `Mbaw doz ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Lan henz',
  toggle: 'Hai/haep lan henz',
  collapse: 'Souhaeuj lan henz',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Mbouj itdingh',
  invalid: 'Loeng',
  completed: 'Gaenq guh sat',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Ringx dauqma',
  scrollForward: 'Ringx bae naj',
  moreTabs: 'Engq lai byauhcenh',
  close: 'Haep',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Engq lai',
  scrollBack: 'Ringx dauqma',
  scrollForward: 'Ringx bae naj',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Cingq gyahcai…',
  loadError: 'Gyahcai mbouj baenz',
  retry: 'Caiq sawq',
  rename: 'Gaij coh: {label}',
  moved: { other: 'Gaenq senj: {label}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Cujyau',
});
