// ar text of the @salmonui/core families (see ../ar.ts): the shared
// form field validation messages and the dialog core (Dialog, AlertDialog,
// Drawer).

import type { LocalePack } from '../../locale-pack.js';

/** Validation messages of every form field; `{0}` / `{1}` are the rule arguments. */
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'هذا الحقل مطلوب.',
  validationMin: 'يُرجى إدخال قيمة أكبر من أو تساوي {0}.',
  validationMax: 'يُرجى إدخال قيمة أصغر من أو تساوي {0}.',
  validationRange: 'يُرجى إدخال قيمة بين {0} و{1}.',
  validationMinLength: 'الحد الأدنى لعدد الأحرف: {0}.',
  validationMaxLength: 'الحد الأقصى لعدد الأحرف: {0}.',
  validationRangeLength: 'يجب أن يكون عدد الأحرف بين {0} و{1}.',
  validationNumber: 'يُرجى إدخال رقم صالح.',
  validationDigits: 'يُرجى إدخال أرقام فقط.',
  validationEmail: 'يُرجى إدخال عنوان بريد إلكتروني صالح.',
  validationUrl: 'يُرجى إدخال عنوان URL صالح.',
  validationDate: 'يُرجى إدخال تاريخ صالح.',
  validationDateIso: 'يُرجى إدخال تاريخ صالح (ISO).',
  validationCreditcard: 'يُرجى إدخال رقم بطاقة ائتمان صالح.',
  validationTel: 'يُرجى إدخال رقم هاتف صالح.',
  validationPattern: 'يُرجى إدخال قيمة صحيحة.',
  validationValidate: 'يُرجى إدخال قيمة صحيحة.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'إغلاق',
  moved: (position: { readonly x: number; readonly y: number }): string => `تم النقل إلى ${position.x}، ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `تم تغيير الحجم إلى ${size.width} في ${size.height}`,
  resize: 'تغيير الحجم',
  // Logical edges named for right-to-left text (`start` is the right edge).
  resizeEdge: (edge: string): string => `تغيير الحجم (${EDGES[edge] ?? edge})`,
});

const EDGES: Readonly<Record<string, string>> = { top: 'الحافة العلوية', bottom: 'الحافة السفلية', start: 'الحافة اليمنى', end: 'الحافة اليسرى', topStart: 'الزاوية العلوية اليمنى', topEnd: 'الزاوية العلوية اليسرى', bottomStart: 'الزاوية السفلية اليمنى', bottomEnd: 'الزاوية السفلية اليسرى' };
