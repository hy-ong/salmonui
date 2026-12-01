// he text of the @salmonui/core families (see ../he.ts): the shared
// form field validation messages and the dialog core (Dialog, AlertDialog,
// Drawer).

import type { LocalePack } from '../../locale-pack.js';

/** Validation messages of every form field; `{0}` / `{1}` are the rule arguments. */
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'זהו שדה חובה.',
  validationMin: 'יש להזין ערך שגדול מ-{0} או שווה לו.',
  validationMax: 'יש להזין ערך שקטן מ-{0} או שווה לו.',
  validationRange: 'יש להזין ערך בין {0} ל-{1}.',
  validationMinLength: 'מספר התווים המינימלי: {0}.',
  validationMaxLength: 'מספר התווים המקסימלי: {0}.',
  validationRangeLength: 'מספר התווים חייב להיות בין {0} ל-{1}.',
  validationNumber: 'יש להזין מספר תקין.',
  validationDigits: 'יש להזין ספרות בלבד.',
  validationEmail: 'יש להזין כתובת אימייל תקינה.',
  validationUrl: 'יש להזין כתובת URL תקינה.',
  validationDate: 'יש להזין תאריך תקין.',
  validationDateIso: 'יש להזין תאריך תקין (ISO).',
  validationCreditcard: 'יש להזין מספר כרטיס אשראי תקין.',
  validationTel: 'יש להזין מספר טלפון תקין.',
  validationPattern: 'יש להזין ערך נכון.',
  validationValidate: 'יש להזין ערך נכון.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'סגירה',
  moved: (position: { readonly x: number; readonly y: number }): string => `בוצעה העברה אל ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `הגודל שונה: ${size.width} על ${size.height}`,
  resize: 'שינוי גודל',
  // Logical edges named for right-to-left text (`start` is the right edge).
  resizeEdge: (edge: string): string => `שינוי גודל (${EDGES[edge] ?? edge})`,
});

const EDGES: Readonly<Record<string, string>> = { top: 'קצה עליון', bottom: 'קצה תחתון', start: 'קצה ימני', end: 'קצה שמאלי', topStart: 'פינה ימנית עליונה', topEnd: 'פינה שמאלית עליונה', bottomStart: 'פינה ימנית תחתונה', bottomEnd: 'פינה שמאלית תחתונה' };
