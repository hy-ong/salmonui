// Azerbaijani (Latin script) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Bu sahə mütləq doldurulmalıdır.',
  validationMin: '{0} və ya daha böyük dəyər daxil edin.',
  validationMax: '{0} və ya daha kiçik dəyər daxil edin.',
  validationRange: '{0} – {1} aralığında dəyər daxil edin.',
  validationMinLength: 'Ən azı {0} simvol daxil edin.',
  validationMaxLength: 'Ən çoxu {0} simvol daxil edin.',
  validationRangeLength: 'Uzunluğu {0} – {1} simvol olan dəyər daxil edin.',
  validationNumber: 'Düzgün ədəd daxil edin.',
  validationDigits: 'Yalnız rəqəm daxil edin.',
  validationEmail: 'Düzgün e-poçt ünvanı daxil edin.',
  validationUrl: 'Düzgün URL daxil edin.',
  validationDate: 'Düzgün tarix daxil edin.',
  validationDateIso: 'Düzgün tarix daxil edin (ISO).',
  validationCreditcard: 'Düzgün kredit kartı nömrəsi daxil edin.',
  validationTel: 'Düzgün telefon nömrəsi daxil edin.',
  validationPattern: 'Düzgün dəyər daxil edin.',
  validationValidate: 'Düzgün dəyər daxil edin.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'yuxarı kənar',
  bottom: 'aşağı kənar',
  start: 'sol kənar',
  end: 'sağ kənar',
  topStart: 'yuxarı sol künc',
  topEnd: 'yuxarı sağ künc',
  bottomStart: 'aşağı sol künc',
  bottomEnd: 'aşağı sağ künc',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Bağla',
  moved: (position: { readonly x: number; readonly y: number }): string => `Yeni mövqe: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Yeni ölçü: ${size.width} × ${size.height}`,
  resize: 'Ölçüsünü dəyiş',
  // Logical edges named for left-to-right text (`start` is the left edge).
  resizeEdge: (edge: string): string => `Ölçüsünü dəyiş (${EDGES[edge] ?? edge})`,
});
