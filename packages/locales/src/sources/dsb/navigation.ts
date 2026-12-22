// Lower Sorbian text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Nawigacija pó bokach',
  firstPage: 'Prědny bok',
  previousPage: 'Pjerwjejšny bok',
  nextPage: 'Pśiducy bok',
  lastPage: 'Slědny bok',
  previousPages: 'Pjerwjejšne boki',
  nextPages: 'Pśiduce boki',
  pageButton: 'Bok {page}',
  pageLabel: '',
  pagerInfo: 'Bok {page} z {pageCount}',
  pagerInfoUnknown: 'Bok {page}',
  pagerItems: { one: '({count} element)', two: '({count} elementa)', few: '({count} elementy)', other: '({count} elementow)' },
  pageSize: 'Elementy na bok',
  allItems: 'Wšykne',
  goToPage: 'K bokoju',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Nawigaciska sćažka',
  ellipsis: 'Schowane źěle nawigaciskeje sćažki pokazaś',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'karusel',
  slide: 'folija',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} z ${total}` : `${index} z ${total}`),
  previous: 'Pjerwjejšna folija',
  next: 'Pśiduca folija',
  play: 'Awtomatisku prezentaciju startowaś',
  pause: 'Awtomatisku prezentaciju zastajiś',
  indicators: 'Foliju za pokazanje wubraś',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Folija ${index}: ${label}` : `Folija ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Bocnica',
  toggle: 'Bocnicu pokazaś abo schowaś',
  collapse: 'Bocnicu schowaś',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Opcionalny',
  invalid: 'Zmólka',
  completed: 'Dokóńcony',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Rejtariki slědk kulnuś',
  scrollForward: 'Rejtariki doprědka kulnuś',
  moreTabs: 'Dalšne rejtariki',
  close: 'Zacyniś',
  addTab: 'Rejtarik pśidaś',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Wěcej',
  scrollBack: 'Slědk kulnuś',
  scrollForward: 'Doprědka kulnuś',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Zacytujo se…',
  loadError: 'Zacytanje njejo se raźiło',
  retry: 'Hyšći raz wopytaś',
  rename: 'Pśemjeniś: {label}',
  moved: { '=1': 'Pśesunjone: {label}', one: '{count} pśesunjony element', two: '{count} pśesunjonej elementa', few: '{count} pśesunjone elementy', other: '{count} pśesunjonych elementow' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Głowny meni',
});
