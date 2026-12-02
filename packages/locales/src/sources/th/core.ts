// th text of the @salmonui/core families (see ../th.ts): the shared
// form field validation messages and the dialog core (Dialog, AlertDialog,
// Drawer).

import type { LocalePack } from '../../locale-pack.js';

/** Validation messages of every form field; `{0}` / `{1}` are the rule arguments. */
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'ต้องระบุข้อมูลในช่องนี้',
  validationMin: 'กรุณากรอกค่าที่มากกว่าหรือเท่ากับ {0}',
  validationMax: 'กรุณากรอกค่าที่น้อยกว่าหรือเท่ากับ {0}',
  validationRange: 'กรุณากรอกค่าระหว่าง {0} ถึง {1}',
  validationMinLength: 'กรุณากรอกอย่างน้อย {0} อักขระ',
  validationMaxLength: 'กรุณากรอกไม่เกิน {0} อักขระ',
  validationRangeLength: 'กรุณากรอกข้อมูลความยาว {0} ถึง {1} อักขระ',
  validationNumber: 'กรุณากรอกตัวเลขที่ถูกต้อง',
  validationDigits: 'กรุณากรอกเฉพาะตัวเลข 0-9',
  validationEmail: 'กรุณากรอกที่อยู่อีเมลที่ถูกต้อง',
  validationUrl: 'กรุณากรอก URL ที่ถูกต้อง',
  validationDate: 'กรุณากรอกวันที่ที่ถูกต้อง',
  validationDateIso: 'กรุณากรอกวันที่ที่ถูกต้อง (รูปแบบ ISO)',
  validationCreditcard: 'กรุณากรอกหมายเลขบัตรเครดิตที่ถูกต้อง',
  validationTel: 'กรุณากรอกหมายเลขโทรศัพท์ที่ถูกต้อง',
  validationPattern: 'กรุณากรอกค่าที่ถูกต้อง',
  validationValidate: 'กรุณากรอกค่าที่ถูกต้อง',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'ปิด',
  moved: (position: { readonly x: number; readonly y: number }): string => `ย้ายไปที่ ${position.x}, ${position.y} แล้ว`,
  resized: (size: { readonly width: number; readonly height: number }): string => `ปรับขนาดเป็น ${size.width} × ${size.height} แล้ว`,
  resize: 'ปรับขนาด',
  // Logical edges named for left-to-right text (`start` is the left edge).
  resizeEdge: (edge: string): string => `ปรับขนาด (${EDGES[edge] ?? edge})`,
});

const EDGES: Readonly<Record<string, string>> = { top: 'ขอบบน', bottom: 'ขอบล่าง', start: 'ขอบซ้าย', end: 'ขอบขวา', topStart: 'มุมซ้ายบน', topEnd: 'มุมขวาบน', bottomStart: 'มุมซ้ายล่าง', bottomEnd: 'มุมขวาล่าง' };
