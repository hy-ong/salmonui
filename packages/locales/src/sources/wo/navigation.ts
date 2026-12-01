// Wolof text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Xët yi',
  firstPage: 'Xët bu njëkk',
  previousPage: 'Xët bi jiitu',
  nextPage: 'Xët bi ci topp',
  lastPage: 'Xët bu mujj',
  previousPages: 'Xët yi jiitu',
  nextPages: 'Xët yi ci topp',
  pageButton: 'Xët {page}',
  pageLabel: '',
  pagerInfo: 'Xët {page} ci {pageCount}',
  pagerInfoUnknown: 'Xët {page}',
  pagerItems: '({count} lëf)',
  pageSize: 'Lëf ci xët bu nekk',
  allItems: 'Lépp',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Yoonu dem',
  ellipsis: 'Wone barab yu nëbbu yi',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'wëndelukaayu nataal',
  slide: 'xët',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} ci ${total}` : `${index} ci ${total}`),
  previous: 'Xët bi jiitu',
  next: 'Xët bi ci topp',
  play: 'Tàmbali wone xët yi ci boppam',
  pause: 'Taxawal wone xët yi ci boppam',
  indicators: 'Tànn xët bi ngay wone',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Xët ${index}: ${label}` : `Xët ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Panno bu wet',
  toggle: 'Wone walla nëbb panno bu wet bi',
  collapse: 'Laxas panno bu wet bi',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Warul',
  invalid: 'Njuumte',
  completed: 'Jeex na',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Yóbbu wet yi ginnaaw',
  scrollForward: 'Yóbbu wet yi kanam',
  moreTabs: 'Yeneen wet',
  close: 'Tëj',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Yeneen',
  scrollBack: 'Wàcc ginnaaw',
  scrollForward: 'Jëm kanam',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Mu ngi yebu…',
  loadError: 'Mënuñu ko yeb',
  retry: 'Jéemaat',
  rename: 'Soppi tur: {label}',
  moved: { '=1': 'Toxal nañu {label}', other: 'Lëf yu ñu toxal: {count}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Menu bu mag',
});
