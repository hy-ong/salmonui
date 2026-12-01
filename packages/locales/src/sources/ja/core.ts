// ja text of the @salmonui/core families (see ../ja.ts): the shared
// form field validation messages and the dialog core (Dialog, AlertDialog,
// Drawer).

import type { LocalePack } from '../../locale-pack.js';

/** Validation messages of every form field; `{0}` / `{1}` are the rule arguments. */
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'この項目は必須です。',
  validationMin: '{0} 以上の値を入力してください。',
  validationMax: '{0} 以下の値を入力してください。',
  validationRange: '{0} から {1} までの値を入力してください。',
  validationMinLength: '{0} 文字以上で入力してください。',
  validationMaxLength: '{0} 文字以内で入力してください。',
  validationRangeLength: '{0} 文字以上 {1} 文字以内で入力してください。',
  validationNumber: '有効な数値を入力してください。',
  validationDigits: '数字のみを入力してください。',
  validationEmail: '有効なメールアドレスを入力してください。',
  validationUrl: '有効な URL を入力してください。',
  validationDate: '有効な日付を入力してください。',
  validationDateIso: '有効な日付（ISO 形式）を入力してください。',
  validationCreditcard: '有効なクレジットカード番号を入力してください。',
  validationTel: '有効な電話番号を入力してください。',
  validationPattern: '正しい値を入力してください。',
  validationValidate: '正しい値を入力してください。',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: '閉じる',
  moved: (position: { readonly x: number; readonly y: number }): string => `${position.x}, ${position.y} に移動しました`,
  resized: (size: { readonly width: number; readonly height: number }): string => `サイズを ${size.width} × ${size.height} に変更しました`,
  resize: 'サイズを変更',
  // Logical edges named for left-to-right text (`start` is the left edge).
  resizeEdge: (edge: string): string => `サイズを変更（${EDGES[edge] ?? edge}）`,
});

const EDGES: Readonly<Record<string, string>> = { top: '上端', bottom: '下端', start: '左端', end: '右端', topStart: '左上隅', topEnd: '右上隅', bottomStart: '左下隅', bottomEnd: '右下隅' };
