// fa text of the @salmonui/core families (see ../fa.ts): the shared
// form field validation messages and the dialog core (Dialog, AlertDialog,
// Drawer).

import type { LocalePack } from '../../locale-pack.js';

/** Validation messages of every form field; `{0}` / `{1}` are the rule arguments. */
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'پر کردن این فیلد الزامی است.',
  validationMin: 'لطفاً مقداری بزرگ‌تر یا برابر با {0} وارد کنید.',
  validationMax: 'لطفاً مقداری کوچک‌تر یا برابر با {0} وارد کنید.',
  validationRange: 'لطفاً مقداری بین {0} و {1} وارد کنید.',
  validationMinLength: 'لطفاً حداقل {0} نویسه وارد کنید.',
  validationMaxLength: 'لطفاً حداکثر {0} نویسه وارد کنید.',
  validationRangeLength: 'لطفاً مقداری با طول بین {0} و {1} نویسه وارد کنید.',
  validationNumber: 'لطفاً عدد معتبری وارد کنید.',
  validationDigits: 'لطفاً فقط رقم وارد کنید.',
  validationEmail: 'لطفاً نشانی ایمیل معتبری وارد کنید.',
  validationUrl: 'لطفاً نشانی اینترنتی معتبری وارد کنید.',
  validationDate: 'لطفاً تاریخ معتبری وارد کنید.',
  validationDateIso: 'لطفاً تاریخ معتبری (ISO) وارد کنید.',
  validationCreditcard: 'لطفاً شمارهٔ کارت اعتباری معتبری وارد کنید.',
  validationTel: 'لطفاً شمارهٔ تلفن معتبری وارد کنید.',
  validationPattern: 'لطفاً مقدار درستی وارد کنید.',
  validationValidate: 'لطفاً مقدار درستی وارد کنید.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'بستن',
  moved: (position: { readonly x: number; readonly y: number }): string => `به ${position.x}، ${position.y} منتقل شد`,
  resized: (size: { readonly width: number; readonly height: number }): string => `اندازه به ${size.width} در ${size.height} تغییر کرد`,
  resize: 'تغییر اندازه',
  // Logical edges named for right-to-left text (`start` is the right edge).
  resizeEdge: (edge: string): string => `تغییر اندازه (${EDGES[edge] ?? edge})`,
});

const EDGES: Readonly<Record<string, string>> = { top: 'لبهٔ بالا', bottom: 'لبهٔ پایین', start: 'لبهٔ راست', end: 'لبهٔ چپ', topStart: 'گوشهٔ بالا راست', topEnd: 'گوشهٔ بالا چپ', bottomStart: 'گوشهٔ پایین راست', bottomEnd: 'گوشهٔ پایین چپ' };
