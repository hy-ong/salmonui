// Kikuyu (Gĩkũyũ) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Mathangũ',
  firstPage: 'Ithangũ rĩa mbere',
  previousPage: 'Ithangũ rĩrĩa rĩhĩtũku',
  nextPage: 'Ithangũ rĩrĩa rĩrũmĩrĩire',
  lastPage: 'Ithangũ rĩa mũthia',
  previousPages: 'Mathangũ marĩa mahĩtũku',
  nextPages: 'Mathangũ marĩa marũmĩrĩire',
  pageButton: 'Ithangũ {page}',
  pageLabel: '',
  pagerInfo: '{page} harĩ mathangũ {pageCount}',
  pagerInfoUnknown: 'Ithangũ {page}',
  pagerItems: '(indo: {count})',
  pageSize: 'Indo o ithangũ',
  allItems: 'Ciothe',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Njĩra',
  ellipsis: 'Onania njĩra ĩrĩa ĩhithĩtwo',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'kĩonania kĩa mbica',
  slide: 'mbica',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} harĩ ${total}` : `${index} harĩ ${total}`),
  previous: 'Mbica ĩrĩa ĩhĩtũku',
  next: 'Mbica ĩrĩa ĩrũmĩrĩire',
  play: 'Ambĩrĩria kuonania mbica o ĩmwe ĩmwe',
  pause: 'Rũgamia kuonania mbica',
  indicators: 'Thuura mbica ĩrĩa ĩkuonanio',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Mbica ${index}: ${label}` : `Mbica ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Kĩbaũ kĩa mũena',
  toggle: 'Onania kana ũhithe kĩbaũ kĩa mũena',
  collapse: 'Kunja kĩbaũ kĩa mũena',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Ti nginya',
  invalid: 'Ihĩtia',
  completed: 'Nĩ kwarĩkire',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Thamia tabu na thutha',
  scrollForward: 'Thamia tabu na mbere',
  moreTabs: 'Tabu ingĩ',
  close: 'Hinga',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Makĩria',
  scrollBack: 'Thiĩ na thutha',
  scrollForward: 'Thiĩ na mbere',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Nĩkũrarehwo…',
  loadError: 'Gũtiahotekire kũrehe',
  retry: 'Geria rĩngĩ',
  rename: 'Cenjia rĩĩtwa: {label}',
  moved: /* @__PURE__ */ Object.freeze({ '=1': 'Kĩndũ gĩathamio: {label}', other: 'Indo ithamĩtio: {count}' }),
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Menyu nene',
});
