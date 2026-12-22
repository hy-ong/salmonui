// Pashto text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'د مخونو لارښود',
  firstPage: 'لومړی مخ',
  previousPage: 'مخکینی مخ',
  nextPage: 'بل مخ',
  lastPage: 'وروستی مخ',
  previousPages: 'مخکیني مخونه',
  nextPages: 'ورپسې مخونه',
  pageButton: 'مخ {page}',
  pageLabel: '',
  pagerInfo: 'مخ {page} له {pageCount} څخه',
  pagerInfoUnknown: 'مخ {page}',
  pagerItems: { one: '({count} توکی)', other: '({count} توکي)' },
  pageSize: 'په هر مخ کې توکي',
  allItems: 'ټول',
  goToPage: 'مخ ته تلل',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'د مخ لاره',
  ellipsis: 'د لارې پټې برخې ښودل',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'څرخنده ښودنه',
  slide: 'سلایډ',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}، ${index} له ${total} څخه` : `${index} له ${total} څخه`),
  previous: 'مخکینی سلایډ',
  next: 'بل سلایډ',
  play: 'د سلایډونو خپلکاره ښودل پیلول',
  pause: 'د سلایډونو خپلکاره ښودل درول',
  indicators: 'د ښودلو لپاره سلایډ وټاکئ',
  indicator: (index: number, _total: number, label?: string): string => (label ? `سلایډ ${index}: ${label}` : `سلایډ ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'اړخیزه پټه',
  toggle: 'اړخیزه پټه ښودل یا پټول',
  collapse: 'اړخیزه پټه راټولول',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'اختیاري',
  invalid: 'تېروتنه',
  completed: 'بشپړ شوی',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ټبونه شاته وړل',
  scrollForward: 'ټبونه مخته وړل',
  moreTabs: 'نور ټبونه',
  close: 'بندول',
  addTab: 'ټب زیاتول',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'نور',
  scrollBack: 'شاته تلل',
  scrollForward: 'مخته تلل',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'بارېږي…',
  loadError: 'بارول ناکام شول',
  retry: 'بیا هڅه کول',
  rename: 'نوم بدلول: {label}',
  moved: { one: 'ولېږدول شو: {label}', other: '{count} توکي ولېږدول شول' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'اصلي',
});
