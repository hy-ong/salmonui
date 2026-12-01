// Swampy Cree (syllabics) text of the @salmonui/navigation families. The
// plural form "one" covers 0 and 1, so it keeps the number.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'ᒪᓯᓇᐦᐃᑲᓀᑭᓇ',
  firstPage: 'ᓂᐢᑕᒼ ᒪᓯᓇᐦᐃᑲᓀᑭᐣ',
  previousPage: 'ᐅᑖᕽ ᒪᓯᓇᐦᐃᑲᓀᑭᐣ',
  nextPage: 'ᓃᑳᐣ ᒪᓯᓇᐦᐃᑲᓀᑭᐣ',
  lastPage: 'ᐃᐢᑳᐧᐨ ᒪᓯᓇᐦᐃᑲᓀᑭᐣ',
  previousPages: 'ᐅᑖᕽ ᒪᓯᓇᐦᐃᑲᓀᑭᓇ',
  nextPages: 'ᓃᑳᐣ ᒪᓯᓇᐦᐃᑲᓀᑭᓇ',
  pageButton: 'ᒪᓯᓇᐦᐃᑲᓀᑭᐣ {page}',
  pageLabel: '',
  pagerInfo: 'ᒪᓯᓇᐦᐃᑲᓀᑭᐣ {page} ᐅᐦᒋ {pageCount}',
  pagerInfoUnknown: 'ᒪᓯᓇᐦᐃᑲᓀᑭᐣ {page}',
  pagerItems: { one: '({count} ᑮᑲᐧᕀ)', other: '({count} ᑮᑲᐧᔭ)' },
  pageSize: 'ᑕᐦᑐ ᑮᑲᐧᔭ ᐯᔭᐠ ᒪᓯᓇᐦᐃᑲᓀᑭᐣ',
  allItems: 'ᑲᐦᑭᓇᐤ',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'ᒣᐢᑲᓇᐤ',
  ellipsis: 'ᐚᐸᐦᑎᐦᐃᐍ ᑳᑳᑖᓲᑭ',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'ᑳᐚᓴᑳᐸᓂᐠ',
  slide: 'ᒪᓯᓂᐸᓂᐏᐣ',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} ᐅᐦᒋ ${total}` : `${index} ᐅᐦᒋ ${total}`),
  previous: 'ᐅᑖᕽ ᒪᓯᓂᐸᓂᐏᐣ',
  next: 'ᓃᑳᐣ ᒪᓯᓂᐸᓂᐏᐣ',
  play: 'ᒫᒋᐦᑖ, ᑖᓂᑕᐦᑐ ᒪᓯᓂᐸᓂᐏᓇ',
  pause: 'ᐴᓂ, ᑖᓂᑕᐦᑐ ᒪᓯᓂᐸᓂᐏᓇ',
  indicators: 'ᓇᐘᓲᓇ ᒪᓯᓂᐸᓂᐏᐣ',
  indicator: (index: number, _total: number, label?: string): string => (label ? `ᒪᓯᓂᐸᓂᐏᐣ ${index}: ${label}` : `ᒪᓯᓂᐸᓂᐏᐣ ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'ᒌᑭᐊᐸᐦᑳᐧᐣ',
  toggle: 'ᐚᐸᐦᑎᐦᐃᐍ ᐊᐦᐴ ᑳᑕ ᒌᑭᐊᐸᐦᑳᐧᐣ',
  collapse: 'ᐊᑲᐧᓇᐦᐊ ᒌᑭᐊᐸᐦᑳᐧᐣ',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'ᒨᓇ ᑭᐦᒋᓂᑕᐍᓂᐦᑖᑲᐧᐣ',
  invalid: 'ᐸᑕᐦᐊᒧᐏᐣ',
  completed: 'ᑮᓯᐦᑖᐤ',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ᐅᑖᕽ ᐃᑐᐦᑕ',
  scrollForward: 'ᓃᑳᐣ ᐃᑐᐦᑕ',
  moreTabs: 'ᐊᔨᐚᐠ ᒪᓯᓇᐦᐃᑲᓀᑭᓇ',
  close: 'ᑭᐸᐦᐊ',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'ᐊᔨᐚᐠ',
  scrollBack: 'ᐅᑖᕽ ᐃᑐᐦᑕ',
  scrollForward: 'ᓃᑳᐣ ᐃᑐᐦᑕ',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'ᐯᐦᐅ…',
  loadError: 'ᒨᓇ ᑮᐯᑖᐤ',
  retry: 'ᑮᐦᑖᐧᒼ ᑯᒋᐦᑕ',
  rename: 'ᒣᐢᑯᑕᐢᑖ ᐑᐦᐅᐏᐣ {label}',
  moved: { '=1': '{label} ᐋᐦᑕᐢᑖᐤ', one: '{count} ᑮᑲᐧᕀ ᐋᐦᑕᐢᑖᐤ', other: '{count} ᑮᑲᐧᔭ ᐋᐦᑕᐢᑖᐘ' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'ᑭᐦᒋᓇᐘᓲᓂᑲᐣ',
});
