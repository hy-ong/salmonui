// Cantonese (Traditional, Hong Kong) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: '上邊',
  bottom: '下邊',
  start: '左邊',
  end: '右邊',
  topStart: '左上角',
  topEnd: '右上角',
  bottomStart: '左下角',
  bottomEnd: '右下角',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: '呢個欄位一定要填。',
  validationMin: '請輸入大過或者等於 {0} 嘅數值。',
  validationMax: '請輸入細過或者等於 {0} 嘅數值。',
  validationRange: '請輸入 {0} 到 {1} 之間嘅數值。',
  validationMinLength: '請輸入最少 {0} 個字元。',
  validationMaxLength: '請輸入最多 {0} 個字元。',
  validationRangeLength: '請輸入 {0} 到 {1} 個字元。',
  validationNumber: '請輸入有效嘅數字。',
  validationDigits: '淨係可以輸入數字。',
  validationEmail: '請輸入有效嘅電郵地址。',
  validationUrl: '請輸入有效嘅網址。',
  validationDate: '請輸入有效嘅日期。',
  validationDateIso: '請輸入有效嘅日期（ISO）。',
  validationCreditcard: '請輸入有效嘅信用卡號碼。',
  validationTel: '請輸入有效嘅電話號碼。',
  validationPattern: '請輸入正確嘅內容。',
  validationValidate: '請輸入正確嘅內容。',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: '關閉',
  moved: (position: { readonly x: number; readonly y: number }): string => `移咗去 ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `大細改咗做 ${size.width} × ${size.height}`,
  resize: '調整大細',
  resizeEdge: (edge: string): string => `調整大細（${EDGES[edge] ?? edge}）`,
});
