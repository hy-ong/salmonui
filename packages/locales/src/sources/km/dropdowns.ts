// Khmer text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'រកមិនឃើញលទ្ធផល',
  noData: 'គ្មានជម្រើស',
  loading: 'កំពុងផ្ទុក…',
  loadError: 'សំណើបរាជ័យ',
  retry: 'ព្យាយាមម្ដងទៀត',
  selectAll: 'ជ្រើសរើសទាំងអស់',
  deselectAll: 'ដោះការជ្រើសរើសទាំងអស់',
  clear: 'សម្អាត',
  removeValue: (label: string): string => `ដក ${label} ចេញ`,
  selectedCount: (count: number): string => `បានជ្រើសរើសធាតុចំនួន ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'គ្មានលទ្ធផល' : `លទ្ធផលចំនួន ${count}`),
  limitReached: (max: number): string => `បានជ្រើសរើសដល់ចំនួនកំណត់ ${max} ហើយ`,
  search: 'ស្វែងរក',
  close: 'បិទ',
  toggle: 'បង្ហាញជម្រើស',
  selectedValues: 'តម្លៃដែលបានជ្រើសរើស',
  create: (text: string): string => `បន្ថែម “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'កំពុងផ្ទុក…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'គ្មានធាតុ',
  noResults: 'រកមិនឃើញលទ្ធផលត្រូវគ្នា',
  loading: 'កំពុងផ្ទុក…',
  loadError: 'មិនអាចផ្ទុកធាតុបានទេ',
  retry: 'ព្យាយាមម្ដងទៀត',
  searchLabel: 'ស្វែងរក',
  selectAll: 'ជ្រើសរើសទាំងអស់',
  resultCount: { zero: 'គ្មានលទ្ធផល', other: 'លទ្ធផលចំនួន {count}' },
  selectionLimit: 'បានជ្រើសរើសដល់ចំនួនកំណត់ {max} ហើយ',
  moved: 'បានផ្លាស់ទី {label} ទៅទីតាំងទី {position} នៃ {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'ការណែនាំ',
  noResults: 'គ្មានលទ្ធផល',
  loading: 'កំពុងផ្ទុក…',
  loadError: 'មិនអាចផ្ទុកការណែនាំបានទេ',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'ដែលមាន',
  targetList: 'បានជ្រើសរើស',
  moveToTarget: 'ផ្លាស់ទីទៅបញ្ជីដែលបានជ្រើសរើស',
  moveToSource: 'ផ្លាស់ទីត្រឡប់ទៅបញ្ជីដែលមាន',
  remove: 'ដក {label} ចេញ',
  selectAll: 'ជ្រើសរើសទាំងអស់',
  searchLabel: 'ស្វែងរក',
  noData: 'គ្មានធាតុ',
  noResults: 'រកមិនឃើញលទ្ធផលត្រូវគ្នា',
  previousPage: 'ទំព័រមុន',
  nextPage: 'ទំព័របន្ទាប់',
});
