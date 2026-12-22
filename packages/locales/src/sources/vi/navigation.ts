// Vietnamese text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Phân trang',
  firstPage: 'Trang đầu',
  previousPage: 'Trang trước',
  nextPage: 'Trang sau',
  lastPage: 'Trang cuối',
  previousPages: 'Các trang trước',
  nextPages: 'Các trang sau',
  pageButton: 'Trang {page}',
  pageLabel: '',
  pagerInfo: 'Trang {page}/{pageCount}',
  pagerInfoUnknown: 'Trang {page}',
  pagerItems: '({count} mục)',
  pageSize: 'Số mục mỗi trang',
  allItems: 'Tất cả',
  goToPage: 'Đến trang',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Đường dẫn điều hướng',
  ellipsis: 'Hiện các mục bị ẩn trong đường dẫn',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'băng chuyền',
  slide: 'trang chiếu',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index}/${total}` : `${index}/${total}`),
  previous: 'Trang chiếu trước',
  next: 'Trang chiếu sau',
  play: 'Bắt đầu tự động trình chiếu',
  pause: 'Dừng tự động trình chiếu',
  indicators: 'Chọn trang chiếu để hiển thị',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Trang chiếu ${index}: ${label}` : `Trang chiếu ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Thanh bên',
  toggle: 'Bật/tắt thanh bên',
  collapse: 'Thu gọn thanh bên',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Không bắt buộc',
  invalid: 'Lỗi',
  completed: 'Đã hoàn thành',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Cuộn lùi các thẻ',
  scrollForward: 'Cuộn tới các thẻ',
  moreTabs: 'Thẻ khác',
  close: 'Đóng',
  addTab: 'Thêm thẻ',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Khác',
  scrollBack: 'Cuộn lùi',
  scrollForward: 'Cuộn tới',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Đang tải…',
  loadError: 'Không thể tải',
  retry: 'Thử lại',
  rename: 'Đổi tên {label}',
  moved: { '=1': 'Đã di chuyển {label}', one: 'Đã di chuyển {count} mục', other: 'Đã di chuyển {count} mục' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Menu chính',
});
