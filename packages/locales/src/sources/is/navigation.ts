// Icelandic text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Síðuval',
  firstPage: 'Fyrsta síða',
  previousPage: 'Fyrri síða',
  nextPage: 'Næsta síða',
  lastPage: 'Síðasta síða',
  previousPages: 'Fyrri síður',
  nextPages: 'Næstu síður',
  pageButton: 'Síða {page}',
  pageLabel: '',
  pagerInfo: 'Síða {page} af {pageCount}',
  pagerInfoUnknown: 'Síða {page}',
  // The noun has the same form in both numbers.
  pagerItems: '({count} atriði)',
  pageSize: 'Atriði á síðu',
  allItems: 'Öll',
  goToPage: 'Fara á síðu',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Leiðarslóð',
  ellipsis: 'Sýna falinn hluta slóðar',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'hringekja',
  slide: 'skyggna',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} af ${total}` : `${index} af ${total}`),
  previous: 'Fyrri skyggna',
  next: 'Næsta skyggna',
  play: 'Hefja sjálfvirka skyggnusýningu',
  pause: 'Stöðva sjálfvirka skyggnusýningu',
  indicators: 'Velja skyggnu til að sýna',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Skyggna ${index}: ${label}` : `Skyggna ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Hliðarstika',
  toggle: 'Sýna eða fela hliðarstiku',
  collapse: 'Fella saman hliðarstiku',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Valfrjálst',
  invalid: 'Villa',
  completed: 'Lokið',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Fletta flipum til baka',
  scrollForward: 'Fletta flipum áfram',
  moreTabs: 'Fleiri flipar',
  close: 'Loka',
  addTab: 'Bæta við flipa',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Meira',
  scrollBack: 'Fletta til baka',
  scrollForward: 'Fletta áfram',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Hleður…',
  loadError: 'Ekki tókst að hlaða',
  retry: 'Reyna aftur',
  rename: 'Endurnefna: {label}',
  moved: { '=1': 'Fært: {label}', one: '{count} atriði fært', other: '{count} atriði færð' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Aðalvalmynd',
});
