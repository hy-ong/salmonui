// th text of the @salmonui/overlays families (see ../th.ts). Dialog
// and Drawer read the `dialog` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

export const alertDialog: LocalePack['alertDialog'] = /* @__PURE__ */ Object.freeze({
  ok: 'ตกลง',
  cancel: 'ยกเลิก',
  loading: 'กำลังโหลด',
  error: 'เกิดข้อผิดพลาด กรุณาลองอีกครั้ง',
});

export const tour: LocalePack['tour'] = /* @__PURE__ */ Object.freeze({
  previous: 'ก่อนหน้า',
  next: 'ถัดไป',
  finish: 'เสร็จสิ้น',
  close: 'ปิด',
});
