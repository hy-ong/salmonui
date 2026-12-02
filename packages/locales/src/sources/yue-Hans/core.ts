// Cantonese (Simplified, Guangdong) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: '上边',
  bottom: '下边',
  start: '左边',
  end: '右边',
  topStart: '左上角',
  topEnd: '右上角',
  bottomStart: '左下角',
  bottomEnd: '右下角',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: '呢个字段一定要填。',
  validationMin: '请输入大过或者等于 {0} 嘅数值。',
  validationMax: '请输入细过或者等于 {0} 嘅数值。',
  validationRange: '请输入 {0} 到 {1} 之间嘅数值。',
  validationMinLength: '请输入最少 {0} 个字符。',
  validationMaxLength: '请输入最多 {0} 个字符。',
  validationRangeLength: '请输入 {0} 到 {1} 个字符。',
  validationNumber: '请输入有效嘅数字。',
  validationDigits: '净系可以输入数字。',
  validationEmail: '请输入有效嘅邮箱地址。',
  validationUrl: '请输入有效嘅网址。',
  validationDate: '请输入有效嘅日期。',
  validationDateIso: '请输入有效嘅日期（ISO）。',
  validationCreditcard: '请输入有效嘅信用卡号码。',
  validationTel: '请输入有效嘅电话号码。',
  validationPattern: '请输入正确嘅内容。',
  validationValidate: '请输入正确嘅内容。',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: '关闭',
  moved: (position: { readonly x: number; readonly y: number }): string => `移咗去 ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `大小改咗做 ${size.width} × ${size.height}`,
  resize: '调整大小',
  resizeEdge: (edge: string): string => `调整大小（${EDGES[edge] ?? edge}）`,
});
