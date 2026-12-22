// th text of the @salmonui/navigation families (see ../th.ts).

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'การแบ่งหน้า',
  firstPage: 'หน้าแรก',
  previousPage: 'หน้าก่อนหน้า',
  nextPage: 'หน้าถัดไป',
  lastPage: 'หน้าสุดท้าย',
  previousPages: 'กลุ่มหน้าก่อนหน้า',
  nextPages: 'กลุ่มหน้าถัดไป',
  pageButton: 'หน้า {page}',
  pageLabel: '',
  pagerInfo: 'หน้า {page} จาก {pageCount}',
  pagerInfoUnknown: 'หน้า {page}',
  pagerItems: '({count} รายการ)',
  pageSize: 'รายการต่อหน้า',
  allItems: 'ทั้งหมด',
  goToPage: 'ไปที่หน้า',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'เส้นทางนำทาง',
  ellipsis: 'แสดงเส้นทางนำทางที่ซ่อนอยู่',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'ภาพสไลด์หมุน',
  slide: 'สไลด์',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} จาก ${total}` : `${index} จาก ${total}`),
  previous: 'สไลด์ก่อนหน้า',
  next: 'สไลด์ถัดไป',
  play: 'เริ่มเล่นอัตโนมัติ',
  pause: 'หยุดเล่นอัตโนมัติ',
  indicators: 'เลือกสไลด์ที่จะแสดง',
  indicator: (index: number, _total: number, label?: string): string => (label ? `สไลด์ ${index}: ${label}` : `สไลด์ ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'แถบด้านข้าง',
  toggle: 'ขยาย/ย่อแถบด้านข้าง',
  collapse: 'ย่อแถบด้านข้าง',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'ไม่บังคับ',
  invalid: 'ข้อผิดพลาด',
  completed: 'เสร็จสิ้น',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'เลื่อนแท็บย้อนกลับ',
  scrollForward: 'เลื่อนแท็บไปข้างหน้า',
  moreTabs: 'แท็บเพิ่มเติม',
  close: 'ปิด',
  addTab: 'เพิ่มแท็บ',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'เพิ่มเติม',
  scrollBack: 'เลื่อนย้อนกลับ',
  scrollForward: 'เลื่อนไปข้างหน้า',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'กำลังโหลด…',
  loadError: 'โหลดไม่สำเร็จ',
  retry: 'ลองอีกครั้ง',
  rename: 'เปลี่ยนชื่อ {label}',
  moved: { '=1': 'ย้าย {label} แล้ว', other: 'ย้าย {count} รายการแล้ว' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'เมนูหลัก',
});
