// th text of the @salmonui/layout families (see ../th.ts).

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'คัดลอก',
  copied: 'คัดลอกแล้ว',
  expand: 'ขยาย',
  collapse: 'ย่อ',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'ไม่มีข้อมูล',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'ปรับขนาด',
  collapsePane: 'ย่อ',
  expandPane: 'ขยาย',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'แผง',
  instructions: 'กด Enter หรือ Space เพื่อหยิบแผง ใช้ปุ่มลูกศรเพื่อย้าย กด Shift พร้อมปุ่มลูกศรเพื่อปรับขนาด กด Enter หรือ Space เพื่อวาง และกด Escape เพื่อยกเลิก',
  grabbed: 'หยิบ {label} ที่แถว {row} คอลัมน์ {column} แล้ว',
  moved: 'ย้าย {label} ไปที่แถว {row} คอลัมน์ {column} แล้ว',
  resized: 'ปรับขนาด {label} เป็น {width} × {height} แล้ว',
  dropped: 'วาง {label} ที่แถว {row} คอลัมน์ {column} แล้ว',
  cancelled: '{label} กลับไปที่แถว {row} คอลัมน์ {column} แล้ว',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'ตัวอย่าง',
  close: 'ปิด',
  previous: 'ก่อนหน้า',
  next: 'ถัดไป',
  zoomIn: 'ซูมเข้า',
  zoomOut: 'ซูมออก',
  rotateLeft: 'หมุนซ้าย',
  rotateRight: 'หมุนขวา',
  flipHorizontal: 'พลิกแนวนอน',
  flipVertical: 'พลิกแนวตั้ง',
  reset: 'รีเซ็ต',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'สำเร็จ',
  error: 'ข้อผิดพลาด',
  info: 'ข้อมูล',
  warning: 'คำเตือน',
  notFound: 'ไม่พบหน้า',
  forbidden: 'การเข้าถึงถูกปฏิเสธ',
  serverError: 'ข้อผิดพลาดของเซิร์ฟเวอร์',
});
