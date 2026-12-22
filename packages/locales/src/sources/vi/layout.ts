// Vietnamese text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Không có dữ liệu',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Đổi kích thước',
  collapsePane: 'Thu gọn',
  expandPane: 'Mở rộng',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'khung',
  instructions: 'Nhấn Enter hoặc phím cách để nhấc khung lên. Phím mũi tên để di chuyển, Shift cùng phím mũi tên để đổi kích thước, Enter hoặc phím cách để thả, Escape để hủy.',
  grabbed: 'Đã nhấc {label} tại hàng {row}, cột {column}.',
  moved: 'Đã di chuyển {label} đến hàng {row}, cột {column}.',
  resized: 'Đã đổi kích thước {label} thành {width} × {height}.',
  dropped: 'Đã thả {label} tại hàng {row}, cột {column}.',
  cancelled: '{label} đã trở về hàng {row}, cột {column}.',
});
