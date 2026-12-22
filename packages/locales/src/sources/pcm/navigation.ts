// Nigerian Pidgin text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Waka for di pages',
  firstPage: 'Di first page',
  previousPage: 'Di page before',
  nextPage: 'Di next page',
  lastPage: 'Di last page',
  previousPages: 'Di pages before',
  nextPages: 'Di next pages',
  pageButton: 'Page {page}',
  pageLabel: '',
  pagerInfo: 'Page {page} out of {pageCount}',
  pagerInfoUnknown: 'Page {page}',
  pagerItems: '({count} item)',
  pageSize: 'How many item for one page',
  allItems: 'All of dem',
  goToPage: 'Go di page',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Di road wey you follow',
  ellipsis: 'Show di part of di road wey hide',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'carousel',
  slide: 'slide',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, number ${index} out of ${total}` : `Number ${index} out of ${total}`),
  previous: 'Di slide before',
  next: 'Di next slide',
  play: 'Make di slides dey change by demsef',
  pause: 'Make di slides no change by demsef again',
  indicators: 'Choose di slide wey you wan see',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Slide ${index}: ${label}` : `Slide ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Sidebar',
  toggle: 'Show or hide di sidebar',
  collapse: 'Fold di sidebar',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'No be by force',
  invalid: 'E get error',
  completed: 'E don finish',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Scroll di tabs go back',
  scrollForward: 'Scroll di tabs go front',
  moreTabs: 'Oda tabs wey dey',
  close: 'Close am',
  addTab: 'Add new tab join',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Oda ones',
  scrollBack: 'Scroll go back',
  scrollForward: 'Scroll go front',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'E dey load…',
  loadError: 'E no fit load',
  retry: 'Try am again',
  rename: 'Change di name of {label}',
  moved: { '=1': '{label} don move', one: '{count} item don move', other: '{count} item don move' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Main menu',
});
