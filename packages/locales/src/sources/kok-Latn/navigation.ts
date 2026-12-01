// Konkani (Latin, Romi Konknni) text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Panam',
  firstPage: 'Poilem pan',
  previousPage: 'Fattlem pan',
  nextPage: 'Fuddlem pan',
  lastPage: 'Nimannem pan',
  previousPages: 'Fattlim panam',
  nextPages: 'Fuddlim panam',
  pageButton: 'Pan {page}',
  pageLabel: '',
  pagerInfo: 'Pan {page}, vott {pageCount}',
  pagerInfoUnknown: 'Pan {page}',
  pagerItems: { one: '({count} ghottok)', other: '({count} ghottok)' },
  pageSize: 'Dor panar ghottok',
  allItems: 'Soglle',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Panacho marg',
  ellipsis: 'Margache lipille bhag dakhoyat',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'karosel',
  slide: 'slaid',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index}, vott ${total}` : `${index}, vott ${total}`),
  previous: 'Fattli slaid',
  next: 'Fuddli slaid',
  play: 'Apsuk slaid xo suru korat',
  pause: 'Apsuk slaid xo thamboyat',
  indicators: 'Dakhovpachi slaid vinchat',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Slaid ${index}: ${label}` : `Slaid ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Kuxichi potti',
  toggle: 'Kuxichi potti dakhoyat vo lipoyat',
  collapse: 'Kuxichi potti ankhddayat',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Poryayi',
  invalid: 'Chuk',
  completed: 'Puray zalem',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Tab fattim sorkoyat',
  scrollForward: 'Tab fuddem sorkoyat',
  moreTabs: 'Anik tab',
  close: 'Bond korat',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Anik',
  scrollBack: 'Fattim sorkoyat',
  scrollForward: 'Fuddem sorkoyat',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Load zata…',
  loadError: 'Load zaunk na',
  retry: 'Porot yotn korat',
  rename: 'Nanv bodlat: {label}',
  moved: { '=1': 'Haloilem: {label}', one: '{count} ghottok haloilo', other: '{count} ghottok haloile' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Mukhel',
});
