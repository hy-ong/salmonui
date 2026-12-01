// Māori text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Whakawhārangitanga',
  firstPage: 'Whārangi tuatahi',
  previousPage: 'Whārangi o mua',
  nextPage: 'Whārangi e whai ake',
  lastPage: 'Whārangi whakamutunga',
  previousPages: 'Ngā whārangi o mua',
  nextPages: 'Ngā whārangi e whai ake',
  pageButton: 'Whārangi {page}',
  pageLabel: '',
  pagerInfo: 'Whārangi {page} o {pageCount}',
  pagerInfoUnknown: 'Whārangi {page}',
  pagerItems: { other: '(tūemi: {count})' },
  pageSize: 'Tūemi ia whārangi',
  allItems: 'Katoa',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Ara whakatere',
  ellipsis: 'Whakaaturia ngā taumata huna',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'pōrohita whakaatu',
  slide: 'kiriata',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} o ${total}` : `${index} o ${total}`),
  previous: 'Kiriata o mua',
  next: 'Kiriata e whai ake',
  play: 'Tīmatahia te whakaaturanga aunoa',
  pause: 'Kātia te whakaaturanga aunoa',
  indicators: 'Kōwhiria te kiriata hei whakaatu',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Kiriata ${index}: ${label}` : `Kiriata ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Pae taha',
  toggle: 'Whakaatu, huna rānei i te pae taha',
  collapse: 'Whakawhāitia te pae taha',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Kōwhiringa noa',
  invalid: 'Hapa',
  completed: 'Kua oti',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Panuku whakamuri i ngā ripa',
  scrollForward: 'Panuku whakamua i ngā ripa',
  moreTabs: 'Ētahi atu ripa',
  close: 'Katia',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Ētahi atu',
  scrollBack: 'Panuku whakamuri',
  scrollForward: 'Panuku whakamua',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'E uta ana…',
  loadError: 'I rahua te uta',
  retry: 'Whakamātau anō',
  rename: 'Tapaina anō: {label}',
  moved: { '=1': 'Kua nekehia: {label}', other: 'Kua nekehia ngā tūemi: {count}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Matua',
});
