// Vietnamese text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
// Nouns do not change after a number.
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Không tìm thấy kết quả',
  noData: 'Không có lựa chọn',
  loading: 'Đang tải…',
  loadError: 'Yêu cầu thất bại',
  retry: 'Thử lại',
  selectAll: 'Chọn tất cả',
  deselectAll: 'Bỏ chọn tất cả',
  clear: 'Xóa',
  removeValue: (label: string): string => `Gỡ bỏ ${label}`,
  selectedCount: (count: number): string => `Đã chọn ${count} mục`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Không có kết quả' : `${count} kết quả`),
  limitReached: (max: number): string => `Đã đạt giới hạn chọn là ${max}`,
  search: 'Tìm kiếm',
  close: 'Đóng',
  toggle: 'Hiện các lựa chọn',
  selectedValues: 'Các giá trị đã chọn',
  create: (text: string): string => `Thêm “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Đang tải…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Không có mục nào',
  noResults: 'Không tìm thấy mục phù hợp',
  loading: 'Đang tải…',
  loadError: 'Không thể tải các mục',
  retry: 'Thử lại',
  searchLabel: 'Tìm kiếm',
  selectAll: 'Chọn tất cả',
  resultCount: { zero: 'Không có kết quả', one: '{count} kết quả', other: '{count} kết quả' },
  selectionLimit: 'Đã đạt giới hạn chọn là {max}',
  moved: 'Đã di chuyển {label} đến vị trí {position}/{count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Gợi ý',
  noResults: 'Không có kết quả',
  loading: 'Đang tải…',
  loadError: 'Không thể tải các gợi ý',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Có sẵn',
  targetList: 'Đã chọn',
  moveToTarget: 'Chuyển sang mục đã chọn',
  moveToSource: 'Chuyển về mục có sẵn',
  remove: 'Gỡ bỏ {label}',
  selectAll: 'Chọn tất cả',
  searchLabel: 'Tìm kiếm',
  noData: 'Không có mục nào',
  noResults: 'Không tìm thấy mục phù hợp',
  previousPage: 'Trang trước',
  nextPage: 'Trang sau',
});
