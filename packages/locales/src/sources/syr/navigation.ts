// Classical Syriac text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'ܡܢܝܢܐ ܕܕ̈ܦܐ',
  firstPage: 'ܕܦܐ ܩܕܡܝܐ',
  previousPage: 'ܕܦܐ ܕܩܕܡ',
  nextPage: 'ܕܦܐ ܕܒܬܪ',
  lastPage: 'ܕܦܐ ܐܚܪܝܐ',
  previousPages: 'ܕ̈ܦܐ ܕܩܕܡ',
  nextPages: 'ܕ̈ܦܐ ܕܒܬܪ',
  pageButton: 'ܕܦܐ {page}',
  pageLabel: '',
  pagerInfo: '{page} ܡܢ {pageCount} ܕ̈ܦܐ',
  pagerInfoUnknown: 'ܕܦܐ {page}',
  pagerItems: { one: '(ܨܒܘܬܐ ܚܕܐ)', other: '({count} ܨܒܘ̈ܬܐ)' },
  pageSize: 'ܨܒܘ̈ܬܐ ܒܕܦܐ',
  allItems: 'ܟܠܗܘܢ',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'ܫܒܝܠܐ ܕܕܘܟ̈ܝܬܐ',
  ellipsis: 'ܚܘܝ ܕܘܟ̈ܝܬܐ ܟܣܝ̈ܬܐ',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'ܓܠܓܠܐ ܕܨܘܪ̈ܬܐ',
  slide: 'ܨܘܪܬܐ',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}، ${index} ܡܢ ${total}` : `${index} ܡܢ ${total}`),
  previous: 'ܨܘܪܬܐ ܕܩܕܡ',
  next: 'ܨܘܪܬܐ ܕܒܬܪ',
  play: 'ܫܪܝ ܚܘܝܐ ܕܨܘܪ̈ܬܐ ܡܢ ܢܦܫܗ',
  pause: 'ܟܠܝ ܚܘܝܐ ܕܨܘܪ̈ܬܐ ܡܢ ܢܦܫܗ',
  indicators: 'ܓܒܝ ܨܘܪܬܐ ܠܡܚܘܝܘ',
  indicator: (index: number, _total: number, label?: string): string => (label ? `ܨܘܪܬܐ ${index}: ${label}` : `ܨܘܪܬܐ ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'ܦܢܝܬܐ ܕܓܒܐ',
  toggle: 'ܚܘܝ ܐܘ ܟܣܝ ܦܢܝܬܐ ܕܓܒܐ',
  collapse: 'ܥܘܦ ܦܢܝܬܐ ܕܓܒܐ',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'ܒܨܒܝܢܐ',
  invalid: 'ܛܥܝܘܬܐ',
  completed: 'ܫܠܡ',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ܓܪܘܪ ܠܫܢ̈ܐ ܠܒܣܬܪ',
  scrollForward: 'ܓܪܘܪ ܠܫܢ̈ܐ ܠܩܕܡ',
  moreTabs: 'ܠܫܢ̈ܐ ܐܚܪ̈ܢܐ',
  close: 'ܐܚܘܕ',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'ܝܬܝܪ',
  scrollBack: 'ܓܪܘܪ ܠܒܣܬܪ',
  scrollForward: 'ܓܪܘܪ ܠܩܕܡ',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'ܡܬܛܥܢ…',
  loadError: 'ܠܐ ܐܬܛܥܢ',
  retry: 'ܢܣܝ ܬܘܒ',
  rename: 'ܫܚܠܦ ܫܡܐ: {label}',
  moved: 'ܐܫܬܢܝ: {label}',
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'ܪܫܝܐ',
});
