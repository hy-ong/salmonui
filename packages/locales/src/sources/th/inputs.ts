// th text of the @salmonui/inputs families (see ../th.ts). The
// `validation*` keys of every field are the `validation` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so core needs no inputs types). */
export interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description in @salmonui/inputs (color.ts), in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'สีแดง'],
  [45, 'สีส้ม'],
  [70, 'สีเหลือง'],
  [100, 'สีเขียวอมเหลือง'],
  [155, 'สีเขียว'],
  [190, 'สีฟ้าอมเขียว'],
  [250, 'สีน้ำเงิน'],
  [285, 'สีม่วง'],
  [330, 'สีม่วงแดง'],
  [345, 'สีชมพู'],
  [361, 'สีแดง'],
];

/** The hue's name for the hue slider's `aria-valuetext` ("สีเขียว"). Not exported, like `colorName`. */
const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'สีแดง';

/**
 * The Thai description of a color for `aria-valuetext` and swatch names
 * ("สีเขียวเข้มสด", "สีเทาอ่อน", "โปร่งใส"). Not exported: every named export of this
 * file is a catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'โปร่งใส';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'เข้มมาก' : l < 38 ? 'เข้ม' : l > 85 ? 'อ่อนมาก' : l > 65 ? 'อ่อน' : '';
  let name: string;
  if (l < 6) name = 'สีดำ';
  else if (l > 97) name = 'สีขาว';
  else if (s < 10) name = `สีเทา${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'สีส้ม' || hue === 'สีแดง') && l < 38 && s < 85;
    const tone = s < 35 ? 'อมเทา' : s > 85 ? 'สด' : '';
    name = `${brown ? 'สีน้ำตาล' : hue}${lightness}${tone}`;
  }
  return color.alpha < 1 ? `${name} ความทึบ ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ล้าง',
  showPassword: 'แสดงรหัสผ่าน',
  search: 'ค้นหา',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ล้าง',
  incomplete: 'กรุณากรอกค่าให้ครบถ้วน',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'เพิ่ม',
  decrement: 'ลด',
  clear: 'ล้าง',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'กรุณากรอกให้ครบ {0} อักขระ',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{0} จาก {1} ดาว',
  clear: 'ล้างคะแนน',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'ค่าต่ำสุด',
  end: 'ค่าสูงสุด',
  thumb: 'ค่าที่ {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'เลือกหรือลากไฟล์มาวาง',
  uploadAll: 'อัปโหลด',
  clearAll: 'ล้าง',
  removeFile: 'นำ {0} ออก',
  cancelFile: 'ยกเลิก {0}',
  retryFile: 'ลอง {0} อีกครั้ง',
  filesAdded: 'เพิ่มแล้ว {0} ไฟล์',
  preparing: 'กำลังประมวลผล',
  queued: 'พร้อม',
  uploading: 'กำลังอัปโหลด',
  uploaded: 'อัปโหลดแล้ว',
  error: 'อัปโหลดไม่สำเร็จ',
  canceled: 'ยกเลิกแล้ว',
  type: 'ไม่อนุญาตไฟล์ประเภทนี้',
  tooSmall: 'เล็กกว่า {0}',
  tooLarge: 'ใหญ่กว่า {0}',
  tooMany: 'เกิน {0} ไฟล์',
  upload: 'อัปโหลดไม่สำเร็จ',
  remove: 'นำออกไม่สำเร็จ',
  previewFile: 'ดูตัวอย่าง {0}',
  downloadFile: 'ดาวน์โหลด {0}',
  rejected: 'ไฟล์ถูกปฏิเสธ',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'ลายเซ็น ว่าง',
  signed: 'ลายเซ็น ลงนามแล้ว',
  typeMode: 'พิมพ์ชื่อของคุณ',
  typeLabel: 'ชื่อ',
  clear: 'ล้าง',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'สี',
  dialog: 'ตัวเลือกสี',
  area: 'ความอิ่มตัวและความสว่าง',
  colors: 'สี',
  recentColors: 'สีที่ใช้ล่าสุด',
  noColor: 'ไม่มีสี',
  apply: 'ใช้',
  cancel: 'ยกเลิก',
  current: 'ปัจจุบัน',
  previous: 'ก่อนหน้า',
  clear: 'ล้าง',
  hex: 'Hex',
  switchToSwatches: 'แสดงตัวอย่างสี',
  switchToArea: 'แสดงพื้นที่สี',
  saturation: 'ความอิ่มตัว',
  brightness: 'ความสว่าง',
  hue: 'เฉดสี',
  alpha: 'ความทึบ',
  format: 'รูปแบบสี',
  solid: 'สีเดียว',
  gradient: 'ไล่ระดับสี',
  stop: 'จุดสีที่ {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'สี',
  saturation: 'ความอิ่มตัว',
  brightness: 'ความสว่าง',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'เฉดสี',
  alpha: 'ความทึบ',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ล้าง',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'ไม่มีสี',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'สี',
  noColor: 'ไม่มีสี',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'แปลงเสียงเป็นข้อความ',
  start: 'เริ่มฟัง',
  stop: 'หยุดฟัง',
  unsupported: 'เบราว์เซอร์นี้ไม่รองรับการรู้จำเสียงพูด',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'ส่ง',
});
