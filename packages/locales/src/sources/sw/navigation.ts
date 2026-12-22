// Swahili text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Usogezaji wa kurasa',
  firstPage: 'Ukurasa wa kwanza',
  previousPage: 'Ukurasa uliotangulia',
  nextPage: 'Ukurasa unaofuata',
  lastPage: 'Ukurasa wa mwisho',
  previousPages: 'Kurasa zilizotangulia',
  nextPages: 'Kurasa zinazofuata',
  pageButton: 'Ukurasa wa {page}',
  pageLabel: '',
  pagerInfo: 'Ukurasa wa {page} kati ya {pageCount}',
  pagerInfoUnknown: 'Ukurasa wa {page}',
  pagerItems: { one: '(kipengee {count})', other: '(vipengee {count})' },
  pageSize: 'Vipengee kwa kila ukurasa',
  allItems: 'Vyote',
  goToPage: 'Nenda kwenye ukurasa',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Njia ya ukurasa',
  ellipsis: 'Onyesha sehemu za njia zilizofichwa',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'jukwaa la slaidi',
  slide: 'slaidi',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} kati ya ${total}` : `${index} kati ya ${total}`),
  previous: 'Slaidi iliyotangulia',
  next: 'Slaidi inayofuata',
  play: 'Anza kuonyesha slaidi kiotomatiki',
  pause: 'Acha kuonyesha slaidi kiotomatiki',
  indicators: 'Chagua slaidi ya kuonyesha',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Slaidi ya ${index}: ${label}` : `Slaidi ya ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Utepe wa kando',
  toggle: 'Onyesha au ufiche utepe wa kando',
  collapse: 'Kunja utepe wa kando',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Si lazima',
  invalid: 'Hitilafu',
  completed: 'Imekamilika',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Sogeza vichupo nyuma',
  scrollForward: 'Sogeza vichupo mbele',
  moreTabs: 'Vichupo zaidi',
  close: 'Funga',
  addTab: 'Ongeza kichupo',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Zaidi',
  scrollBack: 'Sogeza nyuma',
  scrollForward: 'Sogeza mbele',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Inapakia…',
  loadError: 'Imeshindwa kupakia',
  retry: 'Jaribu tena',
  rename: 'Badilisha jina: {label}',
  moved: { one: 'Kipengee kimesogezwa: {label}', other: 'Vipengee {count} vimesogezwa' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Menyu kuu',
});
