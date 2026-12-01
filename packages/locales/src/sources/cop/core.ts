// Coptic (Bohairic) text of the @salmonui/core families. The same
// validation texts are in dataGrid and queryBuilder.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'ⲡⲁⲓⲙⲁ ⲛⲥϧⲁⲓ ⲟⲩⲁⲛⲁⲅⲕⲁⲓⲟⲛ ⲡⲉ.',
  validationMin: 'ⲁⲣⲓⲡⲉⲙⲡϣⲁ ⲛⲥϧⲁⲓ ⲛⲟⲩⲧⲓⲙⲏ (ⲉⲗⲁⲭⲓⲥⲧⲟⲛ: {0}).',
  validationMax: 'ⲁⲣⲓⲡⲉⲙⲡϣⲁ ⲛⲥϧⲁⲓ ⲛⲟⲩⲧⲓⲙⲏ (ⲙⲉⲅⲓⲥⲧⲟⲛ: {0}).',
  validationRange: 'ⲁⲣⲓⲡⲉⲙⲡϣⲁ ⲛⲥϧⲁⲓ ⲛⲟⲩⲧⲓⲙⲏ ⲓⲥϫⲉⲛ {0} ϣⲁ {1}.',
  validationMinLength: 'ⲁⲣⲓⲡⲉⲙⲡϣⲁ ⲛⲥϧⲁⲓ ⲛϩⲁⲛⲥⲧⲟⲓⲭⲓⲟⲛ (ⲉⲗⲁⲭⲓⲥⲧⲟⲛ: {0}).',
  validationMaxLength: 'ⲁⲣⲓⲡⲉⲙⲡϣⲁ ⲛⲥϧⲁⲓ ⲛϩⲁⲛⲥⲧⲟⲓⲭⲓⲟⲛ (ⲙⲉⲅⲓⲥⲧⲟⲛ: {0}).',
  validationRangeLength: 'ⲁⲣⲓⲡⲉⲙⲡϣⲁ ⲛⲥϧⲁⲓ ⲛϩⲁⲛⲥⲧⲟⲓⲭⲓⲟⲛ (ⲓⲥϫⲉⲛ {0} ϣⲁ {1}).',
  validationNumber: 'ⲁⲣⲓⲡⲉⲙⲡϣⲁ ⲛⲥϧⲁⲓ ⲛⲟⲩⲏⲡⲓ ⲉϥⲥⲟⲩⲧⲱⲛ.',
  validationDigits: 'ⲁⲣⲓⲡⲉⲙⲡϣⲁ ⲛⲥϧⲁⲓ ⲛϩⲁⲛⲏⲡⲓ ⲙⲙⲁⲩⲁⲧⲟⲩ.',
  validationEmail: 'ⲁⲣⲓⲡⲉⲙⲡϣⲁ ⲛⲥϧⲁⲓ ⲛⲟⲩⲙⲁ ⲛⲉⲡⲓⲥⲧⲟⲗⲏ ⲉϥⲥⲟⲩⲧⲱⲛ.',
  validationUrl: 'ⲁⲣⲓⲡⲉⲙⲡϣⲁ ⲛⲥϧⲁⲓ ⲛⲟⲩⲙⲁ (URL) ⲉϥⲥⲟⲩⲧⲱⲛ.',
  validationDate: 'ⲁⲣⲓⲡⲉⲙⲡϣⲁ ⲛⲥϧⲁⲓ ⲛⲟⲩⲥⲟⲩ ⲉϥⲥⲟⲩⲧⲱⲛ.',
  validationDateIso: 'ⲁⲣⲓⲡⲉⲙⲡϣⲁ ⲛⲥϧⲁⲓ ⲛⲟⲩⲥⲟⲩ ⲉϥⲥⲟⲩⲧⲱⲛ (ISO).',
  validationCreditcard: 'ⲁⲣⲓⲡⲉⲙⲡϣⲁ ⲛⲥϧⲁⲓ ⲛⲟⲩⲏⲡⲓ ⲛⲧⲉ ⲡⲓⲧⲧⲁⲕⲓⲟⲛ ⲛⲧⲓⲙⲏ ⲉϥⲥⲟⲩⲧⲱⲛ.',
  validationTel: 'ⲁⲣⲓⲡⲉⲙⲡϣⲁ ⲛⲥϧⲁⲓ ⲛⲟⲩⲏⲡⲓ ⲛⲧⲏⲗⲉⲫⲱⲛⲟⲛ ⲉϥⲥⲟⲩⲧⲱⲛ.',
  validationPattern: 'ⲁⲣⲓⲡⲉⲙⲡϣⲁ ⲛⲥϧⲁⲓ ⲛⲟⲩⲧⲓⲙⲏ ⲉⲥⲥⲟⲩⲧⲱⲛ.',
  validationValidate: 'ⲁⲣⲓⲡⲉⲙⲡϣⲁ ⲛⲥϧⲁⲓ ⲛⲟⲩⲧⲓⲙⲏ ⲉⲥⲥⲟⲩⲧⲱⲛ.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'ⲡⲓⲥⲡⲟⲧⲟⲩ ⲛϩⲣⲏⲓ',
  bottom: 'ⲡⲓⲥⲡⲟⲧⲟⲩ ⲛⲥⲁⲡⲉⲥⲏⲧ',
  start: 'ⲡⲓⲥⲡⲟⲧⲟⲩ ⲛⲧⲉ ϯⲁⲣⲭⲏ',
  end: 'ⲡⲓⲥⲡⲟⲧⲟⲩ ⲛⲧⲉ ⲡϫⲱⲕ',
  topStart: 'ϯⲕⲟⲟϩ ⲛϩⲣⲏⲓ ⲛⲧⲉ ϯⲁⲣⲭⲏ',
  topEnd: 'ϯⲕⲟⲟϩ ⲛϩⲣⲏⲓ ⲛⲧⲉ ⲡϫⲱⲕ',
  bottomStart: 'ϯⲕⲟⲟϩ ⲛⲥⲁⲡⲉⲥⲏⲧ ⲛⲧⲉ ϯⲁⲣⲭⲏ',
  bottomEnd: 'ϯⲕⲟⲟϩ ⲛⲥⲁⲡⲉⲥⲏⲧ ⲛⲧⲉ ⲡϫⲱⲕ',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'ϣⲱⲧⲉⲙ',
  moved: (position: { readonly x: number; readonly y: number }): string => `ⲡⲓⲙⲁ ⲙⲃⲉⲣⲓ: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `ⲡⲓϣⲓ ⲙⲃⲉⲣⲓ: ${size.width} × ${size.height}`,
  resize: 'ϣⲓⲃϯ ⲙⲡⲓϣⲓ',
  resizeEdge: (edge: string): string => `ϣⲓⲃϯ ⲙⲡⲓϣⲓ (${EDGES[edge] ?? edge})`,
});
