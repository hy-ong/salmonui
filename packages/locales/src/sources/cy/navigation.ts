// Welsh text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Tudalennu',
  firstPage: 'Y dudalen gyntaf',
  previousPage: 'Y dudalen flaenorol',
  nextPage: 'Y dudalen nesaf',
  lastPage: 'Y dudalen olaf',
  previousPages: 'Tudalennau blaenorol',
  nextPages: 'Tudalennau nesaf',
  pageButton: 'Tudalen {page}',
  pageLabel: '',
  pagerInfo: 'Tudalen {page} o {pageCount}',
  pagerInfoUnknown: 'Tudalen {page}',
  pagerItems: '({count} eitem)',
  pageSize: 'Eitemau fesul tudalen',
  allItems: 'Y cyfan',
  goToPage: 'Neidio i dudalen',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Briwsion bara',
  ellipsis: 'Dangos y briwsion bara cudd',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'carwsél',
  slide: 'sleid',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} o ${total}` : `${index} o ${total}`),
  previous: 'Y sleid flaenorol',
  next: 'Y sleid nesaf',
  play: 'Dechrau’r sioe sleidiau awtomatig',
  pause: 'Stopio’r sioe sleidiau awtomatig',
  indicators: 'Dewis sleid i’w dangos',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Sleid ${index}: ${label}` : `Sleid ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Bar ochr',
  toggle: 'Dangos neu guddio’r bar ochr',
  collapse: 'Crebachu’r bar ochr',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Dewisol',
  invalid: 'Gwall',
  completed: 'Wedi’i gwblhau',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Sgrolio’r tabiau yn ôl',
  scrollForward: 'Sgrolio’r tabiau ymlaen',
  moreTabs: 'Rhagor o dabiau',
  close: 'Cau',
  addTab: 'Ychwanegu tab',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Rhagor',
  scrollBack: 'Sgrolio’n ôl',
  scrollForward: 'Sgrolio ymlaen',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Yn llwytho…',
  loadError: 'Doedd dim modd llwytho',
  retry: 'Ceisio eto',
  rename: 'Ailenwi {label}',
  // "eitem" never mutates; `=1` names the item instead of counting it.
  moved: { '=1': 'Symudwyd {label}', zero: 'Symudwyd {count} eitem', one: 'Symudwyd {count} eitem', two: 'Symudwyd {count} eitem', few: 'Symudwyd {count} eitem', many: 'Symudwyd {count} eitem', other: 'Symudwyd {count} eitem' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Prif ddewislen',
});
