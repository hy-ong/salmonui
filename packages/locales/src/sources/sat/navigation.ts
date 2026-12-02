// Santali (Ol Chiki) text of the @salmonui/navigation families. The pager has
// its own plural formatter (no "=1"); Santali plural categories are one, two
// and other, and counted nouns do not change.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'ᱥᱟᱦᱴᱟ ᱠᱚ',
  firstPage: 'ᱯᱩᱭᱞᱩ ᱥᱟᱦᱴᱟ',
  previousPage: 'ᱢᱟᱲᱟᱝ ᱥᱟᱦᱴᱟ',
  nextPage: 'ᱛᱟᱭᱚᱢ ᱥᱟᱦᱴᱟ',
  lastPage: 'ᱢᱩᱪᱟᱹᱫ ᱥᱟᱦᱴᱟ',
  previousPages: 'ᱢᱟᱲᱟᱝ ᱥᱟᱦᱴᱟ ᱠᱚ',
  nextPages: 'ᱛᱟᱭᱚᱢ ᱥᱟᱦᱴᱟ ᱠᱚ',
  pageButton: 'ᱥᱟᱦᱴᱟ {page}',
  pageLabel: '',
  pagerInfo: '{page}/{pageCount} ᱥᱟᱦᱴᱟ',
  pagerInfoUnknown: 'ᱥᱟᱦᱴᱟ {page}',
  pagerItems: { one: '({count} ᱡᱤᱱᱤᱥ)', two: '({count} ᱡᱤᱱᱤᱥ)', other: '({count} ᱡᱤᱱᱤᱥ)' },
  pageSize: 'ᱢᱤᱫᱴᱟᱹᱝ ᱥᱟᱦᱴᱟ ᱨᱮ ᱡᱤᱱᱤᱥ',
  allItems: 'ᱡᱚᱛᱚ',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'ᱦᱚᱨ ᱪᱤᱱᱦᱟᱹ',
  ellipsis: 'ᱩᱠᱩ ᱟᱠᱟᱱ ᱦᱚᱨ ᱪᱤᱱᱦᱟᱹ ᱩᱫᱩᱜ',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'ᱥᱞᱟᱭᱤᱰ ᱧᱮᱞ',
  slide: 'ᱥᱞᱟᱭᱤᱰ',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index}/${total}` : `${index}/${total}`),
  previous: 'ᱢᱟᱲᱟᱝ ᱥᱞᱟᱭᱤᱰ',
  next: 'ᱛᱟᱭᱚᱢ ᱥᱞᱟᱭᱤᱰ',
  play: 'ᱟᱡ ᱛᱮ ᱥᱞᱟᱭᱤᱰ ᱩᱫᱩᱜ ᱮᱛᱦᱚᱵ',
  pause: 'ᱟᱡ ᱛᱮ ᱥᱞᱟᱭᱤᱰ ᱩᱫᱩᱜ ᱛᱤᱝᱜᱩ',
  indicators: 'ᱩᱫᱩᱜ ᱞᱟᱹᱜᱤᱫ ᱥᱞᱟᱭᱤᱰ ᱵᱟᱪᱷᱟᱣ',
  indicator: (index: number, _total: number, label?: string): string => (label ? `ᱥᱞᱟᱭᱤᱰ ${index}: ${label}` : `ᱥᱞᱟᱭᱤᱰ ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'ᱥᱟᱭᱤᱰᱵᱟᱨ',
  toggle: 'ᱥᱟᱭᱤᱰᱵᱟᱨ ᱩᱫᱩᱜ ᱥᱮ ᱩᱠᱩ',
  collapse: 'ᱥᱟᱭᱤᱰᱵᱟᱨ ᱦᱩᱰᱤᱧ',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'ᱟᱡ ᱠᱩᱥᱤ',
  invalid: 'ᱵᱷᱩᱞ',
  completed: 'ᱯᱩᱨᱟᱹᱣ ᱮᱱᱟ',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ᱴᱮᱵ ᱢᱟᱲᱟᱝ ᱥᱮᱫ ᱥᱠᱨᱚᱞ',
  scrollForward: 'ᱴᱮᱵ ᱛᱟᱭᱚᱢ ᱥᱮᱫ ᱥᱠᱨᱚᱞ',
  moreTabs: 'ᱟᱨᱦᱚᱸ ᱴᱮᱵ',
  close: 'ᱵᱚᱸᱫᱚ',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'ᱟᱨᱦᱚᱸ',
  scrollBack: 'ᱢᱟᱲᱟᱝ ᱥᱮᱫ ᱥᱠᱨᱚᱞ',
  scrollForward: 'ᱛᱟᱭᱚᱢ ᱥᱮᱫ ᱥᱠᱨᱚᱞ',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'ᱞᱟᱫᱮ ᱠᱟᱱᱟ…',
  loadError: 'ᱞᱟᱫᱮ ᱵᱟᱝ ᱦᱩᱭ ᱫᱟᱲᱮᱭᱮᱱᱟ',
  retry: 'ᱫᱩᱦᱲᱟᱹ ᱪᱮᱥᱴᱟ',
  rename: 'ᱧᱩᱛᱩᱢ ᱵᱚᱫᱚᱞ: {label}',
  // One item reads its name, more items read their number (as {label} too).
  moved: { one: '{label} ᱩᱪᱟᱹᱲ ᱮᱱᱟ', two: '{label} ᱩᱪᱟᱹᱲ ᱮᱱᱟ', other: '{label} ᱩᱪᱟᱹᱲ ᱮᱱᱟ' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'ᱢᱩᱬᱩᱛ',
});
