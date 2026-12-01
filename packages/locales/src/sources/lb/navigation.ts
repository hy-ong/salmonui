// Luxembourgish (Lëtzebuergesch) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Säitennavigatioun',
  firstPage: 'Éischt Säit',
  previousPage: 'Vireg Säit',
  nextPage: 'Nächst Säit',
  lastPage: 'Lescht Säit',
  previousPages: 'Vireg Säiten',
  nextPages: 'Nächst Säiten',
  pageButton: 'Säit {page}',
  pageLabel: '',
  pagerInfo: 'Säit {page} vun {pageCount}',
  pagerInfoUnknown: 'Säit {page}',
  pagerItems: { one: '({count} Element)', other: '({count} Elementer)' },
  pageSize: 'Elementer pro Säit',
  allItems: 'All',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Navigatiounspad',
  ellipsis: 'Verstoppt Elementer vum Navigatiounspad weisen',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'Karussell',
  slide: 'Dia',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} vun ${total}` : `${index} vun ${total}`),
  previous: 'Viregen Dia',
  next: 'Nächsten Dia',
  play: 'Automatesch Diashow starten',
  pause: 'Automatesch Diashow stoppen',
  indicators: 'Dia auswielen',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Dia ${index}: ${label}` : `Dia ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Säiteleescht',
  toggle: 'Säiteleescht weisen oder verstoppen',
  collapse: 'Säiteleescht zouklappen',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Optional',
  invalid: 'Feeler',
  completed: 'Ofgeschloss',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Reider zréck scrollen',
  scrollForward: 'Reider no vir scrollen',
  moreTabs: 'Méi Reider',
  close: 'Zoumaachen',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Méi',
  scrollBack: 'Zréck scrollen',
  scrollForward: 'No vir scrollen',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Gëtt gelueden…',
  loadError: 'Lueden ass feelgeschloen',
  retry: 'Nach eng Kéier probéieren',
  rename: 'Ëmbenennen: {label}',
  moved: { '=1': 'Verréckelt: {label}', one: '{count} Element verréckelt', other: '{count} Elementer verréckelt' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Haaptmenü',
});
