// tr text of the @salmonui/core families (see ../tr.ts): the shared
// form field validation messages and the dialog core (Dialog, AlertDialog,
// Drawer).

import type { LocalePack } from '../../locale-pack.js';

/** Validation messages of every form field; `{0}` / `{1}` are the rule arguments. */
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Bu alan zorunludur.',
  validationMin: 'Lütfen şu değere eşit veya bundan büyük bir değer girin: {0}.',
  validationMax: 'Lütfen şu değere eşit veya bundan küçük bir değer girin: {0}.',
  validationRange: 'Lütfen {0} ile {1} arasında bir değer girin.',
  validationMinLength: 'Lütfen en az {0} karakter girin.',
  validationMaxLength: 'Lütfen en fazla {0} karakter girin.',
  validationRangeLength: 'Lütfen {0} ile {1} karakter arasında bir değer girin.',
  validationNumber: 'Lütfen geçerli bir sayı girin.',
  validationDigits: 'Lütfen yalnızca rakam girin.',
  validationEmail: 'Lütfen geçerli bir e-posta adresi girin.',
  validationUrl: 'Lütfen geçerli bir URL girin.',
  validationDate: 'Lütfen geçerli bir tarih girin.',
  validationDateIso: 'Lütfen geçerli bir tarih (ISO) girin.',
  validationCreditcard: 'Lütfen geçerli bir kredi kartı numarası girin.',
  validationTel: 'Lütfen geçerli bir telefon numarası girin.',
  validationPattern: 'Lütfen doğru bir değer girin.',
  validationValidate: 'Lütfen doğru bir değer girin.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Kapat',
  moved: (position: { readonly x: number; readonly y: number }): string => `Yeni konum: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Yeni boyut: ${size.width} × ${size.height}`,
  resize: 'Yeniden boyutlandır',
  // Logical edges named for left-to-right text (`start` is the left edge).
  resizeEdge: (edge: string): string => `Yeniden boyutlandır (${EDGES[edge] ?? edge})`,
});

const EDGES: Readonly<Record<string, string>> = { top: 'üst kenar', bottom: 'alt kenar', start: 'sol kenar', end: 'sağ kenar', topStart: 'sol üst köşe', topEnd: 'sağ üst köşe', bottomStart: 'sol alt köşe', bottomEnd: 'sağ alt köşe' };
