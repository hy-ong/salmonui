// Maltese text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Paġinazzjoni',
  firstPage: 'L-ewwel paġna',
  previousPage: 'Il-paġna ta’ qabel',
  nextPage: 'Il-paġna li jmiss',
  lastPage: 'L-aħħar paġna',
  previousPages: 'Il-paġni ta’ qabel',
  nextPages: 'Il-paġni ta’ wara',
  pageButton: 'Paġna {page}',
  pageLabel: '',
  pagerInfo: 'Paġna {page} minn {pageCount}',
  pagerInfoUnknown: 'Paġna {page}',
  pagerItems: { one: '({count} element)', two: '({count} elementi)', few: '({count} elementi)', many: '({count} element)', other: '({count} element)' },
  pageSize: 'Elementi kull paġna',
  allItems: 'Kollha',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Mogħdija ta’ navigazzjoni',
  ellipsis: 'Uri l-livelli moħbija',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'karużell',
  slide: 'slajd',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} minn ${total}` : `${index} minn ${total}`),
  previous: 'Slajd ta’ qabel',
  next: 'Slajd li jmiss',
  play: 'Ibda l-wiri awtomatiku tas-slajds',
  pause: 'Waqqaf il-wiri awtomatiku tas-slajds',
  indicators: 'Agħżel is-slajd li trid tara',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Slajd ${index}: ${label}` : `Slajd ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Pannell tal-ġenb',
  toggle: 'Uri jew aħbi l-pannell tal-ġenb',
  collapse: 'Ikkollassa l-pannell tal-ġenb',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Fakultattiv',
  invalid: 'Żball',
  completed: 'Lest',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Skrollja t-tabs lura',
  scrollForward: 'Skrollja t-tabs ’il quddiem',
  moreTabs: 'Aktar tabs',
  close: 'Agħlaq',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Aktar',
  scrollBack: 'Skrollja lura',
  scrollForward: 'Skrollja ’il quddiem',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Qed jitgħabba…',
  loadError: 'It-tagħbija falliet',
  retry: 'Erġa’ pprova',
  rename: 'Ibdel l-isem: {label}',
  // `one` is exactly 1 in Maltese, so it names the item; the other forms count.
  moved: {
    one: '{label}: imċaqlaq',
    two: 'Elementi mċaqalqa: {count}',
    few: 'Elementi mċaqalqa: {count}',
    many: 'Elementi mċaqalqa: {count}',
    other: 'Elementi mċaqalqa: {count}',
  },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Prinċipali',
});
