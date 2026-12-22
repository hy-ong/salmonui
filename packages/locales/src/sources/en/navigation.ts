// English text of the @salmonui/navigation families: the built-in text of the
// components, kept equal to it by `npm run locales:english`.

export const pager = /* @__PURE__ */ Object.freeze({
  label: 'Pagination',
  firstPage: 'First page',
  previousPage: 'Previous page',
  nextPage: 'Next page',
  lastPage: 'Last page',
  previousPages: 'Previous pages',
  nextPages: 'Next pages',
  pageButton: 'Page {page}',
  pageLabel: '',
  pagerInfo: '{page} of {pageCount} pages',
  pagerInfoUnknown: 'Page {page}',
  pagerItems: { one: '(1 item)', other: '({count} items)' },
  pageSize: 'Items per page',
  allItems: 'All',
  goToPage: 'Go to page',
});

export const breadcrumbs = /* @__PURE__ */ Object.freeze({
  label: 'Breadcrumb',
  ellipsis: 'Show hidden breadcrumbs',
});

export const carousel = /* @__PURE__ */ Object.freeze({
  carousel: 'carousel',
  slide: 'slide',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} of ${total}` : `${index} of ${total}`),
  previous: 'Previous slide',
  next: 'Next slide',
  play: 'Start automatic slide show',
  pause: 'Stop automatic slide show',
  indicators: 'Choose slide to display',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Slide ${index}: ${label}` : `Slide ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout = /* @__PURE__ */ Object.freeze({
  panel: 'Sidebar',
  toggle: 'Toggle sidebar',
  collapse: 'Collapse sidebar',
});

export const stepper = /* @__PURE__ */ Object.freeze({
  optional: 'Optional',
  invalid: 'Error',
  completed: 'Completed',
});

export const tabs = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Scroll tabs backward',
  scrollForward: 'Scroll tabs forward',
  moreTabs: 'More tabs',
  close: 'Close',
  addTab: 'Add tab',
});

export const toolbar = /* @__PURE__ */ Object.freeze({
  more: 'More',
  scrollBack: 'Scroll back',
  scrollForward: 'Scroll forward',
});

export const treeView = /* @__PURE__ */ Object.freeze({
  loading: 'Loading…',
  loadError: 'Failed to load',
  retry: 'Retry',
  rename: 'Rename {label}',
  moved: { other: '{label} moved' },
});

export const sidebarMenu = /* @__PURE__ */ Object.freeze({
  label: 'Main',
});
