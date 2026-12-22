// th text of the @salmonui/layout families (see ../th.ts).

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'คัดลอก',
  copied: 'คัดลอกแล้ว',
  expand: 'ขยาย',
  collapse: 'ย่อ',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'ปรับขนาด',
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
