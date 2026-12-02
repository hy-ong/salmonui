// Manx (Gaelg) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Duillagyn',
  firstPage: 'Yn chied duillag',
  previousPage: 'Duillag roie',
  nextPage: 'Duillag ry-heet',
  lastPage: 'Yn duillag s’jerree',
  previousPages: 'Duillagyn roie',
  nextPages: 'Duillagyn ry-heet',
  pageButton: 'Duillag {page}',
  pageLabel: '',
  pagerInfo: 'Duillag {page} jeh {pageCount}',
  pagerInfoUnknown: 'Duillag {page}',
  pagerItems: '(Reddyn: {count})',
  pageSize: 'Reddyn er dagh duillag',
  allItems: 'Ooilley',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Raad',
  ellipsis: 'Soilshaghey ayrnyn follit y raad',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'cassan-sleaidyn',
  slide: 'sleaid',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} jeh ${total}` : `${index} jeh ${total}`),
  previous: 'Sleaid roie',
  next: 'Sleaid ry-heet',
  play: 'Goaill toshiaght er soilshaghey sleaidyn hene',
  pause: 'Scuirr soilshaghey sleaidyn hene',
  indicators: 'Reih sleaid dy hoilshaghey',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Sleaid ${index}: ${label}` : `Sleaid ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Barrey-lhiattee',
  toggle: 'Soilshaghey ny follaghey y varrey-lhiattee',
  collapse: 'Filley y varrey-lhiattee',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Reihoil',
  invalid: 'Marranys',
  completed: 'Jeant',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Scrollaghey ny tabbyn erash',
  scrollForward: 'Scrollaghey ny tabbyn roish',
  moreTabs: 'Tabbyn elley',
  close: 'Dooney',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Ny smoo',
  scrollBack: 'Scrollaghey erash',
  scrollForward: 'Scrollaghey roish',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Laadey…',
  loadError: 'Cha dod eh ve laadit',
  retry: 'Prow reesht',
  rename: 'Caghlaa ennym: {label}',
  moved: {
    '=1': '{label} gleashit',
    one: 'Reddyn gleashit: {count}',
    two: 'Reddyn gleashit: {count}',
    few: 'Reddyn gleashit: {count}',
    other: 'Reddyn gleashit: {count}',
  },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Ard',
});
