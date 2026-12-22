// Norwegian Nynorsk text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Sidenavigering',
  firstPage: 'Første side',
  previousPage: 'Førre side',
  nextPage: 'Neste side',
  lastPage: 'Siste side',
  previousPages: 'Førre sider',
  nextPages: 'Neste sider',
  pageButton: 'Side {page}',
  pageLabel: '',
  pagerInfo: 'Side {page} av {pageCount}',
  pagerInfoUnknown: 'Side {page}',
  pagerItems: { one: '(1 element)', other: '({count} element)' },
  pageSize: 'Element per side',
  allItems: 'Alle',
  goToPage: 'Gå til side',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Navigasjonsstig',
  ellipsis: 'Vis gøymde nivå i stigen',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'karusell',
  slide: 'lysbilete',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} av ${total}` : `${index} av ${total}`),
  previous: 'Førre lysbilete',
  next: 'Neste lysbilete',
  play: 'Start automatisk lysbiletvising',
  pause: 'Stopp automatisk lysbiletvising',
  indicators: 'Vel lysbiletet som skal visast',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Lysbilete ${index}: ${label}` : `Lysbilete ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Sidepanel',
  toggle: 'Vis eller gøym sidepanelet',
  collapse: 'Fald saman sidepanelet',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Valfritt',
  invalid: 'Feil',
  completed: 'Fullført',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Rull fanene bakover',
  scrollForward: 'Rull fanene framover',
  moreTabs: 'Fleire faner',
  close: 'Lukk',
  addTab: 'Legg til fane',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Meir',
  scrollBack: 'Rull bakover',
  scrollForward: 'Rull framover',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Lastar inn …',
  loadError: 'Kunne ikkje laste inn',
  retry: 'Prøv igjen',
  rename: 'Endre namn på {label}',
  moved: { one: '{label} er flytta', other: '{count} element er flytta' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Hovudmeny',
});
