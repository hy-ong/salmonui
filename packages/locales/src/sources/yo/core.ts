// Yoruba text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Àyè yìí pọn dandan.',
  validationMin: 'Jọ̀wọ́ tẹ iye tó tó {0} tàbí tó jù bẹ́ẹ̀ lọ.',
  validationMax: 'Jọ̀wọ́ tẹ iye tí kò ju {0} lọ.',
  validationRange: 'Jọ̀wọ́ tẹ iye tó wà láàárín {0} àti {1}.',
  validationMinLength: 'Jọ̀wọ́ tẹ àmì {0}, ó kéré tán.',
  validationMaxLength: 'Jọ̀wọ́ má ṣe tẹ ju àmì {0} lọ.',
  validationRangeLength: 'Jọ̀wọ́ tẹ iye tí gígùn rẹ̀ wà láàárín àmì {0} àti {1}.',
  validationNumber: 'Jọ̀wọ́ tẹ nọ́ńbà tó tọ́.',
  validationDigits: 'Jọ̀wọ́ tẹ nọ́ńbà nìkan.',
  validationEmail: 'Jọ̀wọ́ tẹ àdírẹ́sì ímeèlì tó tọ́.',
  validationUrl: 'Jọ̀wọ́ tẹ URL tó tọ́.',
  validationDate: 'Jọ̀wọ́ tẹ ọjọ́ tó tọ́.',
  validationDateIso: 'Jọ̀wọ́ tẹ ọjọ́ tó tọ́ (ISO).',
  validationCreditcard: 'Jọ̀wọ́ tẹ nọ́ńbà káàdì ìrajà àwìn tó tọ́.',
  validationTel: 'Jọ̀wọ́ tẹ nọ́ńbà fóònù tó tọ́.',
  validationPattern: 'Jọ̀wọ́ tẹ iye tó tọ́.',
  validationValidate: 'Jọ̀wọ́ tẹ iye tó tọ́.',
});

// The edges and corners a dialog is resized from.
const EDGES: Readonly<Record<string, string>> = {
  top: 'òkè',
  bottom: 'ìsàlẹ̀',
  start: 'ìbẹ̀rẹ̀',
  end: 'ìparí',
  topStart: 'òkè, ìbẹ̀rẹ̀',
  topEnd: 'òkè, ìparí',
  bottomStart: 'ìsàlẹ̀, ìbẹ̀rẹ̀',
  bottomEnd: 'ìsàlẹ̀, ìparí',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Pa dé',
  moved: (position: { readonly x: number; readonly y: number }): string => `A ti sún un sí ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Ìwọ̀n rẹ̀ ti di ${size.width} × ${size.height}`,
  resize: 'Yí ìwọ̀n padà',
  resizeEdge: (edge: string): string => `Yí ìwọ̀n padà (${EDGES[edge] ?? edge})`,
});
