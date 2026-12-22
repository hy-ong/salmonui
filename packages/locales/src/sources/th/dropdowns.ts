// th text of the @salmonui/dropdowns families (see ../th.ts).

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'ไม่พบผลลัพธ์',
  noData: 'ไม่มีตัวเลือก',
  loading: 'กำลังโหลด…',
  loadError: 'คำขอล้มเหลว',
  retry: 'ลองอีกครั้ง',
  selectAll: 'เลือกทั้งหมด',
  deselectAll: 'ยกเลิกการเลือกทั้งหมด',
  clear: 'ล้าง',
  removeValue: (label: string): string => `นำ ${label} ออก`,
  selectedCount: (count: number): string => `เลือกแล้ว ${count} รายการ`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'ไม่มีผลลัพธ์' : `${count} ผลลัพธ์`),
  limitReached: (max: number): string => `เลือกครบจำนวนสูงสุด ${max} รายการแล้ว`,
  search: 'ค้นหา',
  close: 'ปิด',
  toggle: 'แสดงตัวเลือก',
  selectedValues: 'ค่าที่เลือก',
  create: (text: string): string => `เพิ่ม “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'กำลังโหลด…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'ไม่มีรายการ',
  noResults: 'ไม่พบรายการที่ตรงกัน',
  loading: 'กำลังโหลด…',
  loadError: 'ไม่สามารถโหลดรายการได้',
  retry: 'ลองอีกครั้ง',
  searchLabel: 'ค้นหา',
  selectAll: 'เลือกทั้งหมด',
  resultCount: /* @__PURE__ */ Object.freeze({ zero: 'ไม่มีผลลัพธ์', other: '{count} ผลลัพธ์' }),
  selectionLimit: 'เลือกครบจำนวนสูงสุด {max} รายการแล้ว',
  moved: 'ย้าย {label} ไปยังตำแหน่งที่ {position} จาก {count} แล้ว',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'คำแนะนำ',
  noResults: 'ไม่มีผลลัพธ์',
  loading: 'กำลังโหลด…',
  loadError: 'ไม่สามารถโหลดคำแนะนำได้',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'ที่เลือกได้',
  targetList: 'ที่เลือกแล้ว',
  moveToTarget: 'ย้ายไปยังรายการที่เลือก',
  moveToSource: 'ย้ายกลับไปยังรายการที่เลือกได้',
  remove: 'นำ {label} ออก',
  selectAll: 'เลือกทั้งหมด',
  searchLabel: 'ค้นหา',
  noData: 'ไม่มีรายการ',
  noResults: 'ไม่พบรายการที่ตรงกัน',
  previousPage: 'หน้าก่อนหน้า',
  nextPage: 'หน้าถัดไป',
});
