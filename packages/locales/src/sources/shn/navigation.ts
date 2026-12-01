// Shan text of the @salmonui/navigation families. Shan has no plural forms;
// a single moved tree item is named with "=1".

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'ၸႅၵ်ႇၼႃႈလိၵ်ႈ',
  firstPage: 'ၼႃႈလိၵ်ႈ ဢွၼ်တၢင်း',
  previousPage: 'ၼႃႈလိၵ်ႈ ပူၼ်ႉမႃး',
  nextPage: 'ၼႃႈလိၵ်ႈ ၼႃႈ',
  lastPage: 'ၼႃႈလိၵ်ႈ သုတ်းတႃႉ',
  previousPages: 'ၼႃႈလိၵ်ႈ ပူၼ်ႉမႃး',
  nextPages: 'ၼႃႈလိၵ်ႈ ၼႃႈ',
  pageButton: 'ၼႃႈလိၵ်ႈ {page}',
  pageLabel: '',
  pagerInfo: '{page} ၼႂ်း {pageCount} ၼႃႈ',
  pagerInfoUnknown: 'ၼႃႈလိၵ်ႈ {page}',
  pagerItems: { other: '({count} ဢၼ်)' },
  pageSize: 'တၢင်းၼပ်ႉ ၼႂ်းၼႃႈၼိုင်ႈ',
  allItems: 'တင်းမူတ်း',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'တၢင်းၵႂႃႇ ၼႃႈလိၵ်ႈ',
  ellipsis: 'ၼႄ တၢင်းၵႂႃႇ ဢၼ်သိူင်ႇဝႆႉ',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'ၶႅပ်းႁၢင်ႈ ပၼ်ႇ',
  slide: 'ၼႃႈႁၢင်ႈ',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}၊ ${index} ၼႂ်း ${total}` : `${index} ၼႂ်း ${total}`),
  previous: 'ၼႃႈႁၢင်ႈ ပူၼ်ႉမႃး',
  next: 'ၼႃႈႁၢင်ႈ ၼႃႈ',
  play: 'တႄႇ ၼႄၼႃႈႁၢင်ႈ ႁင်းၵူၺ်း',
  pause: 'ၵိုတ်း ၼႄၼႃႈႁၢင်ႈ ႁင်းၵူၺ်း',
  indicators: 'လိူၵ်ႈ ၼႃႈႁၢင်ႈ ဢၼ်တေၼႄ',
  indicator: (index: number, _total: number, label?: string): string => (label ? `ၼႃႈႁၢင်ႈ ${index}: ${label}` : `ၼႃႈႁၢင်ႈ ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'ပၢင်ႇၽၢႆႇၶၢင်',
  toggle: 'ပိုတ်ႇ/ပိၵ်ႉ ပၢင်ႇၽၢႆႇၶၢင်',
  collapse: 'ႁူပ်ႉ ပၢင်ႇၽၢႆႇၶၢင်',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'ဢမ်ႇလူဝ်ႇၵေႃႈလႆႈ',
  invalid: 'ၽိတ်း',
  completed: 'ယဝ်ႉတူဝ်ႈ',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ၶိူၼ်ႈ ထႅပ်ႉ ၶိုၼ်းလင်',
  scrollForward: 'ၶိူၼ်ႈ ထႅပ်ႉ ၵႂႃႇၼႃႈ',
  moreTabs: 'ထႅပ်ႉ ထႅင်ႈ',
  close: 'ပိၵ်ႉ',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'ထႅင်ႈ',
  scrollBack: 'ၶိူၼ်ႈၶိုၼ်းလင်',
  scrollForward: 'ၶိူၼ်ႈၵႂႃႇၼႃႈ',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'တိုၵ်ႉဢဝ်မႃး…',
  loadError: 'ဢဝ်မႃး ဢမ်ႇလႆႈ',
  retry: 'ၸၢမ်းထႅင်ႈ',
  rename: 'လႅၵ်ႈၸိုဝ်ႈ {label}',
  moved: { '=1': '{label} ၶၢႆႉၵႂႃႇ ယဝ်ႉ', other: 'ၶၢႆႉ {count} ဢၼ် ယဝ်ႉ' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'လူင်',
});
