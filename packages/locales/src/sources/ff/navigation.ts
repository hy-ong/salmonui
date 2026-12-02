// Fula (Latin) text of the @salmonui/navigation families. The plural form
// "one" covers 0 and 1, so it keeps the number.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Kelle',
  firstPage: 'Hello adanngo',
  previousPage: 'Hello feƴƴungo',
  nextPage: 'Hello arayngo',
  lastPage: 'Hello sakkitorngo',
  previousPages: 'Kelle feƴƴuɗe',
  nextPages: 'Kelle arayɗe',
  pageButton: 'Hello {page}',
  pageLabel: '',
  pagerInfo: 'Hello {page} e nder {pageCount}',
  pagerInfoUnknown: 'Hello {page}',
  pagerItems: { one: '({count} huunde)', other: '({count} kulle)' },
  pageSize: 'Kulle e hello kala',
  allItems: 'Fof',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Laawol nokku',
  ellipsis: 'Hollu nokkuuji suuɗaaɗi',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'yiiltorde',
  slide: 'hello yiiltorde',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} e nder ${total}` : `${index} e nder ${total}`),
  previous: 'Hello feƴƴungo',
  next: 'Hello arayngo',
  play: 'Fuɗɗo yiiltugol hoore mum',
  pause: 'Darnu yiiltugol hoore mum',
  indicators: 'Suɓo hello hollirteengo',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Hello ${index}: ${label}` : `Hello ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Alluwal sera',
  toggle: 'Hollu walla suuɗ alluwal sera',
  collapse: 'Moɓɓu alluwal sera',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Wonaa doole',
  invalid: 'Juumre',
  completed: 'Timmii',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Yahru kelle caggal',
  scrollForward: 'Yahru kelle yeeso',
  moreTabs: 'Kelle goɗɗe',
  close: 'Uddu',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Goɗɗe',
  scrollBack: 'Yahru caggal',
  scrollForward: 'Yahru yeeso',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Ina loowa…',
  loadError: 'Loowugol roŋkii',
  retry: 'Eto kadi',
  rename: 'Waylu innde {label}',
  moved: { '=1': '{label} yahraama', one: '{count} huunde yahraama', other: '{count} kulle yahraama' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Doggol mawngol',
});
