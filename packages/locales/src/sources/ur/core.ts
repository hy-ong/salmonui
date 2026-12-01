// Urdu text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'یہ فیلڈ لازمی ہے۔',
  validationMin: 'قدر {0} یا اس سے زیادہ ہونی چاہیے۔',
  validationMax: 'قدر {0} یا اس سے کم ہونی چاہیے۔',
  validationRange: 'قدر {0} اور {1} کے درمیان ہونی چاہیے۔',
  validationMinLength: { one: 'براہ کرم کم از کم {0} حرف درج کریں۔', other: 'براہ کرم کم از کم {0} حروف درج کریں۔' },
  validationMaxLength: { one: 'براہ کرم زیادہ سے زیادہ {0} حرف درج کریں۔', other: 'براہ کرم زیادہ سے زیادہ {0} حروف درج کریں۔' },
  validationRangeLength: 'حروف کی تعداد {0} اور {1} کے درمیان ہونی چاہیے۔',
  validationNumber: 'براہ کرم درست عدد درج کریں۔',
  validationDigits: 'براہ کرم صرف ہندسے درج کریں۔',
  validationEmail: 'براہ کرم درست ای میل پتہ درج کریں۔',
  validationUrl: 'براہ کرم درست URL درج کریں۔',
  validationDate: 'براہ کرم درست تاریخ درج کریں۔',
  validationDateIso: 'براہ کرم درست تاریخ (ISO) درج کریں۔',
  validationCreditcard: 'براہ کرم درست کریڈٹ کارڈ نمبر درج کریں۔',
  validationTel: 'براہ کرم درست فون نمبر درج کریں۔',
  validationPattern: 'براہ کرم درست قدر درج کریں۔',
  validationValidate: 'براہ کرم درست قدر درج کریں۔',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'اوپری کنارہ',
  bottom: 'نچلا کنارہ',
  start: 'دایاں کنارہ',
  end: 'بایاں کنارہ',
  topStart: 'اوپری دایاں کونا',
  topEnd: 'اوپری بایاں کونا',
  bottomStart: 'نچلا دایاں کونا',
  bottomEnd: 'نچلا بایاں کونا',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'بند کریں',
  moved: (position: { readonly x: number; readonly y: number }): string => `نیا مقام: ${position.x}، ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `نیا سائز: چوڑائی ${size.width}، اونچائی ${size.height}`,
  resize: 'سائز تبدیل کریں',
  // Logical edges named for right-to-left text (`start` is the right edge).
  resizeEdge: (edge: string): string => `سائز تبدیل کریں (${EDGES[edge] ?? edge})`,
});
