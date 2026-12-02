// Nheengatu text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Pajina itá',
  firstPage: 'Pajina renondewara',
  previousPage: 'Pajina kuera',
  nextPage: 'Amũ pajina',
  lastPage: 'Pajina sakakuerawara',
  previousPages: 'Pajina kuera itá',
  nextPages: 'Amũ pajina itá',
  pageButton: 'Pajina {page}',
  pageLabel: '',
  pagerInfo: 'Pajina {page} / {pageCount}',
  pagerInfoUnknown: 'Pajina {page}',
  pagerItems: { other: '(maã itá: {count})' },
  pageSize: 'Maã itá yepé pajina upé',
  allItems: 'Upaĩ',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Rapé',
  ellipsis: 'Remukameẽ rapé uyumimi waá itá',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'sangawa-rapé',
  slide: 'sangawa',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'Sangawa kuera',
  next: 'Amũ sangawa',
  play: 'Reyupirũ sangawa itá umusasá ae yepé',
  pause: 'Repitasuka sangawa itá umusasá ae yepé',
  indicators: 'Repurawaka sangawa remukameẽ arama',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Sangawa ${index}: ${label}` : `Sangawa ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Painew yké',
  toggle: 'Repirari u resukenda painew yké',
  collapse: 'Resukenda painew yké',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Ti uputari',
  invalid: 'Yawisawa',
  completed: 'Upaú',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Resiki aba itá sakakuera kití',
  scrollForward: 'Resiki aba itá renondé kití',
  moreTabs: 'Amũ aba itá',
  close: 'Resukenda',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Amũ itá',
  scrollBack: 'Resiki sakakuera kití',
  scrollForward: 'Resiki renondé kití',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Usika…',
  loadError: 'Ti usika',
  retry: 'Reyupirũ yuíri',
  rename: 'Remudari rera: {label}',
  moved: { other: 'Usasá: {label}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Renondewara',
});
