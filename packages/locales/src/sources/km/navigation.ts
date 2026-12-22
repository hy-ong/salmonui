// Khmer text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'ការបែងចែកទំព័រ',
  firstPage: 'ទំព័រដំបូង',
  previousPage: 'ទំព័រមុន',
  nextPage: 'ទំព័របន្ទាប់',
  lastPage: 'ទំព័រចុងក្រោយ',
  previousPages: 'ទំព័រមុនៗ',
  nextPages: 'ទំព័របន្តបន្ទាប់',
  pageButton: 'ទំព័រទី {page}',
  pageLabel: '',
  pagerInfo: 'ទំព័រទី {page} នៃ {pageCount}',
  pagerInfoUnknown: 'ទំព័រទី {page}',
  pagerItems: '(ធាតុចំនួន {count})',
  pageSize: 'ចំនួនធាតុក្នុងមួយទំព័រ',
  allItems: 'ទាំងអស់',
  goToPage: 'ទៅកាន់ទំព័រ',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'ផ្លូវនាំទិស',
  ellipsis: 'បង្ហាញផ្លូវនាំទិសដែលបានលាក់',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'បញ្ជីស្លាយវិល',
  slide: 'ស្លាយ',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} នៃ ${total}` : `${index} នៃ ${total}`),
  previous: 'ស្លាយមុន',
  next: 'ស្លាយបន្ទាប់',
  play: 'ចាប់ផ្ដើមបញ្ចាំងស្លាយស្វ័យប្រវត្តិ',
  pause: 'បញ្ឈប់ការបញ្ចាំងស្លាយស្វ័យប្រវត្តិ',
  indicators: 'ជ្រើសរើសស្លាយដែលត្រូវបង្ហាញ',
  indicator: (index: number, _total: number, label?: string): string => (label ? `ស្លាយទី ${index}៖ ${label}` : `ស្លាយទី ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'របារចំហៀង',
  toggle: 'បង្ហាញ ឬលាក់របារចំហៀង',
  collapse: 'បត់របារចំហៀង',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'មិនចាំបាច់',
  invalid: 'កំហុស',
  completed: 'បានបញ្ចប់',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'រំកិលផ្ទាំងថយក្រោយ',
  scrollForward: 'រំកិលផ្ទាំងទៅមុខ',
  moreTabs: 'ផ្ទាំងច្រើនទៀត',
  close: 'បិទ',
  addTab: 'បន្ថែមផ្ទាំង',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'ច្រើនទៀត',
  scrollBack: 'រំកិលថយក្រោយ',
  scrollForward: 'រំកិលទៅមុខ',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'កំពុងផ្ទុក…',
  loadError: 'មិនអាចផ្ទុកបានទេ',
  retry: 'ព្យាយាមម្ដងទៀត',
  rename: 'ប្ដូរឈ្មោះ {label}',
  moved: { '=1': 'បានផ្លាស់ទី {label}', other: 'បានផ្លាស់ទីធាតុចំនួន {count}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'ម៉ឺនុយមេ',
});
