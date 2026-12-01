// Pular (Adlam) text of the @salmonui/navigation families. The plural form
// "one" covers 0 and 1, so it keeps the number.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: '𞤑𞤫𞤤𞥆𞤫',
  firstPage: '𞤖𞤫𞤤𞥆𞤮 𞤢𞤣𞤢𞤲𞥋𞤺𞤮',
  previousPage: '𞤖𞤫𞤤𞥆𞤮 𞤬𞤫𞤰𞥆𞤵𞤲𞥋𞤺𞤮',
  nextPage: '𞤖𞤫𞤤𞥆𞤮 𞤢𞤪𞤢𞤴𞤲𞥋𞤺𞤮',
  lastPage: '𞤖𞤫𞤤𞥆𞤮 𞤧𞤢𞤳𞥆𞤭𞤼𞤮𞤪𞤲𞥋𞤺𞤮',
  previousPages: '𞤑𞤫𞤤𞥆𞤫 𞤬𞤫𞤰𞥆𞤵𞤯𞤫',
  nextPages: '𞤑𞤫𞤤𞥆𞤫 𞤢𞤪𞤢𞤴𞤯𞤫',
  pageButton: '𞤖𞤫𞤤𞥆𞤮 {page}',
  pageLabel: '',
  pagerInfo: '𞤖𞤫𞤤𞥆𞤮 {page} 𞤫 𞤲𞥋𞤣𞤫𞤪 {pageCount}',
  pagerInfoUnknown: '𞤖𞤫𞤤𞥆𞤮 {page}',
  pagerItems: { one: '({count} 𞤸𞤵𞥅𞤲𞥋𞤣𞤫)', other: '({count} 𞤳𞤵𞤤𞥆𞤫)' },
  pageSize: '𞤑𞤵𞤤𞥆𞤫 𞤫 𞤸𞤫𞤤𞥆𞤮 𞤳𞤢𞤤𞤢',
  allItems: '𞤊𞤮𞤬',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: '𞤂𞤢𞥄𞤱𞤮𞤤 𞤲𞤮𞤳𞥆𞤵',
  ellipsis: '𞤖𞤮𞤤𞥆𞤵 𞤲𞤮𞤳𞥆𞤵𞥅𞤶𞤭 𞤧𞤵𞥅𞤯𞤢𞥄𞤯𞤭',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: '𞤴𞤭𞥅𞤤𞤼𞤮𞤪𞤣𞤫',
  slide: '𞤸𞤫𞤤𞥆𞤮 𞤴𞤭𞥅𞤤𞤼𞤮𞤪𞤣𞤫',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}⹁ ${index} 𞤫 𞤲𞥋𞤣𞤫𞤪 ${total}` : `${index} 𞤫 𞤲𞥋𞤣𞤫𞤪 ${total}`),
  previous: '𞤖𞤫𞤤𞥆𞤮 𞤬𞤫𞤰𞥆𞤵𞤲𞥋𞤺𞤮',
  next: '𞤖𞤫𞤤𞥆𞤮 𞤢𞤪𞤢𞤴𞤲𞥋𞤺𞤮',
  play: '𞤊𞤵𞤯𞥆𞤮 𞤴𞤭𞥅𞤤𞤼𞤵𞤺𞤮𞤤 𞤸𞤮𞥅𞤪𞤫 𞤥𞤵𞤥',
  pause: '𞤁𞤢𞤪𞤲𞤵 𞤴𞤭𞥅𞤤𞤼𞤵𞤺𞤮𞤤 𞤸𞤮𞥅𞤪𞤫 𞤥𞤵𞤥',
  indicators: '𞤅𞤵𞤩𞤮 𞤸𞤫𞤤𞥆𞤮 𞤸𞤮𞤤𞥆𞤭𞤪𞤼𞤫𞥅𞤲𞥋𞤺𞤮',
  indicator: (index: number, _total: number, label?: string): string => (label ? `𞤖𞤫𞤤𞥆𞤮 ${index}: ${label}` : `𞤖𞤫𞤤𞥆𞤮 ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: '𞤁𞤮𞤧𞤮𞤤 𞤧𞤫𞤪𞤢',
  toggle: '𞤖𞤮𞤤𞥆𞤵 𞤥𞤢𞥄 𞤧𞤵𞥅𞤯 𞤣𞤮𞤧𞤮𞤤 𞤧𞤫𞤪𞤢',
  collapse: '𞤃𞤮𞤩𞥆𞤵 𞤣𞤮𞤧𞤮𞤤 𞤧𞤫𞤪𞤢',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: '𞤏𞤮𞤲𞤢𞥄 𞤣𞤮𞥅𞤤𞤫',
  invalid: '𞤔𞤵𞥅𞤥𞤪𞤫',
  completed: '𞤚𞤭𞤥𞥆𞤭𞥅',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: '𞤁𞤮𞤺𞤭𞤲 𞤳𞤫𞤤𞥆𞤫 𞤷𞤢𞤺𞥆𞤢𞤤',
  scrollForward: '𞤁𞤮𞤺𞤭𞤲 𞤳𞤫𞤤𞥆𞤫 𞤴𞤫𞥅𞤧𞤮',
  moreTabs: '𞤑𞤫𞤤𞥆𞤫 𞤺𞤮𞤯𞥆𞤫',
  close: '𞤓𞤣𞥆𞤵',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: '𞤘𞤮𞤯𞥆𞤫',
  scrollBack: '𞤁𞤮𞤺𞤭𞤲 𞤷𞤢𞤺𞥆𞤢𞤤',
  scrollForward: '𞤁𞤮𞤺𞤭𞤲 𞤴𞤫𞥅𞤧𞤮',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: '𞤋𞤲𞤢 𞤤𞤮𞥅𞤱𞤢…',
  loadError: '𞤂𞤮𞥅𞤱𞤵𞤺𞤮𞤤 𞤪𞤮𞤽𞤳𞤭𞥅',
  retry: '𞤉𞤼𞤮 𞤳𞤢𞤣𞤭',
  rename: '𞤏𞤢𞤴𞤤𞤵 𞤭𞤲𞥋𞤣𞤫 {label}',
  moved: { '=1': '{label} 𞤴𞤢𞤸𞤪𞤢𞥄𞤥𞤢', one: '{count} 𞤸𞤵𞥅𞤲𞥋𞤣𞤫 𞤴𞤢𞤸𞤪𞤢𞥄𞤥𞤢', other: '{count} 𞤳𞤵𞤤𞥆𞤫 𞤴𞤢𞤸𞤪𞤢𞥄𞤥𞤢' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: '𞤁𞤮𞤧𞤮𞤤 𞤸𞤮𞥅𞤪𞤫',
});
