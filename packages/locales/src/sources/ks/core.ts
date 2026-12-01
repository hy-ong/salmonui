// Kashmiri (Perso-Arabic) text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

// Logical edges named for right-to-left text (`start` is the right edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'ہؠورِم کَنارٕ',
  bottom: 'بۄنِم کَنارٕ',
  start: 'دٔچھُن کَنارٕ',
  end: 'کھوٚوُر کَنارٕ',
  topStart: 'ہؠورِم دٔچھُن کوٗن',
  topEnd: 'ہؠورِم کھوٚوُر کوٗن',
  bottomStart: 'بۄنِم دٔچھُن کوٗن',
  bottomEnd: 'بۄنِم کھوٚوُر کوٗن',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'یہِ خانہٕ چھُ ضروٗری۔',
  validationMin: '{0} یا تَمہِ کھۄتہٕ زیادٕ قیٖمَت دٲخِل کٔرِو۔',
  validationMax: '{0} یا تَمہِ کھۄتہٕ کَم قیٖمَت دٲخِل کٔرِو۔',
  validationRange: '{0} تہٕ {1} درمیان قیٖمَت دٲخِل کٔرِو۔',
  validationMinLength: { one: 'کَم از کَم {0} حَرف دٲخِل کٔرِو۔', other: 'کَم از کَم {0} حَرف دٲخِل کٔرِو۔' },
  validationMaxLength: { one: 'زیادٕ کھۄتہٕ زیادٕ {0} حَرف دٲخِل کٔرِو۔', other: 'زیادٕ کھۄتہٕ زیادٕ {0} حَرف دٲخِل کٔرِو۔' },
  validationRangeLength: 'حَرفَن ہٕنٛز تعداد گژھِ {0} تہٕ {1} درمیان آسٕنۍ۔',
  validationNumber: 'صحیح نَمبَر دٲخِل کٔرِو۔',
  validationDigits: 'صِرف ہِندسہٕ دٲخِل کٔرِو۔',
  validationEmail: 'صحیح ای میل پَتہٕ دٲخِل کٔرِو۔',
  validationUrl: 'صحیح URL دٲخِل کٔرِو۔',
  validationDate: 'صحیح تاریخ دٲخِل کٔرِو۔',
  validationDateIso: 'صحیح تاریخ (ISO) دٲخِل کٔرِو۔',
  validationCreditcard: 'صحیح کریڈِٹ کارڈ نَمبَر دٲخِل کٔرِو۔',
  validationTel: 'صحیح فون نَمبَر دٲخِل کٔرِو۔',
  validationPattern: 'دُرُست قیٖمَت دٲخِل کٔرِو۔',
  validationValidate: 'دُرُست قیٖمَت دٲخِل کٔرِو۔',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'بَنٛد کٔرِو',
  moved: (position: { readonly x: number; readonly y: number }): string => `نٔو جاے: ${position.x}، ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `نوٚو سایز: ${size.width} × ${size.height}`,
  resize: 'سایز بَدلٲوِو',
  resizeEdge: (edge: string): string => `سایز بَدلٲوِو (${EDGES[edge] ?? edge})`,
});
