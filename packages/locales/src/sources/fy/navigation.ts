// West Frisian text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Paginearring',
  firstPage: 'Earste side',
  previousPage: 'Foarige side',
  nextPage: 'Folgjende side',
  lastPage: 'Lêste side',
  previousPages: 'Foarige siden',
  nextPages: 'Folgjende siden',
  pageButton: 'Side {page}',
  pageLabel: '',
  pagerInfo: '{page} fan {pageCount} siden',
  pagerInfoUnknown: 'Side {page}',
  pagerItems: { one: '({count} elemint)', other: '({count} eleminten)' },
  pageSize: 'Eleminten per side',
  allItems: 'Alles',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Navigaasjepaad',
  ellipsis: 'Ferburgen nivo’s sjen litte',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'karrousel',
  slide: 'dia',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} fan ${total}` : `${index} fan ${total}`),
  previous: 'Foarige dia',
  next: 'Folgjende dia',
  play: 'Automatyske diafertoaning begjinne',
  pause: 'Automatyske diafertoaning stopje',
  indicators: 'Kies de dia dy’t toand wurde moat',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Dia ${index}: ${label}` : `Dia ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Sydbalke',
  toggle: 'Sydbalke yn- of útskeakelje',
  collapse: 'Sydbalke ynklappe',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Opsjoneel',
  invalid: 'Flater',
  completed: 'Foltôge',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Ljepblêden werom rôlje',
  scrollForward: 'Ljepblêden foarút rôlje',
  moreTabs: 'Mear ljepblêden',
  close: 'Slute',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Mear',
  scrollBack: 'Werom rôlje',
  scrollForward: 'Foarút rôlje',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Oan it laden…',
  loadError: 'Laden mislearre',
  retry: 'Opnij besykje',
  rename: '{label} omneame',
  moved: { one: '{label} ferpleatst', other: '{label} ferpleatst' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Haadmenu',
});
