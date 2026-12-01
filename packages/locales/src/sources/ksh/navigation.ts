// Kölsch (Colognian, Akademie för uns kölsche Sproch spelling) text of the
// @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Sigge',
  firstPage: 'Eetste Sigg',
  previousPage: 'Vörrije Sigg',
  nextPage: 'Nächste Sigg',
  lastPage: 'Letzte Sigg',
  previousPages: 'Vörrije Sigge',
  nextPages: 'Nächste Sigge',
  pageButton: 'Sigg {page}',
  pageLabel: '',
  pagerInfo: '{page} vun {pageCount} Sigge',
  pagerInfoUnknown: 'Sigg {page}',
  pagerItems: { zero: '({count} Elemente)', one: '({count} Element)', other: '({count} Elemente)' },
  pageSize: 'Elemente pro Sigg',
  allItems: 'All',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Navigationspad',
  ellipsis: 'Verstoche Deile vum Pad zeije',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'Karussell',
  slide: 'Beld',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} vun ${total}` : `${index} vun ${total}`),
  previous: 'Vörrije Beld',
  next: 'Nächste Beld',
  play: 'Belder vun selvs wiggerschalte',
  pause: 'Belder nit mih vun selvs wiggerschalte',
  indicators: 'Beld uswähle',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Beld ${index}: ${label}` : `Beld ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Sigge-Spalt',
  toggle: 'Sigge-Spalt en- oder usblende',
  collapse: 'Sigge-Spalt zoklappe',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Freiwellich',
  invalid: 'Fähler',
  completed: 'Fäädich',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Reiter zoröck scrolle',
  scrollForward: 'Reiter wigger scrolle',
  moreTabs: 'Mih Reiter',
  close: 'Zomaache',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Mih',
  scrollBack: 'Zoröck scrolle',
  scrollForward: 'Wigger scrolle',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Weed jelade…',
  loadError: 'Laade hät nit jeklapp',
  retry: 'Noch ens versöke',
  rename: 'Ömbenenne: {label}',
  moved: { '=1': '{label} verschovve', zero: '{count} Elemente verschovve', one: '{count} Element verschovve', other: '{count} Elemente verschovve' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Haupmenü',
});
