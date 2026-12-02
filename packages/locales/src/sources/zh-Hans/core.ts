// zh-CN text of the @salmonui/core families (see ../zh-CN.ts): the shared
// form field validation messages and the dialog core (Dialog, AlertDialog,
// Drawer).

import type { LocalePack } from '../../locale-pack.js';

/** Validation messages of every form field; `{0}` / `{1}` are the rule arguments. */
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: '此字段为必填。',
  validationMin: '请输入大于或等于 {0} 的值。',
  validationMax: '请输入小于或等于 {0} 的值。',
  validationRange: '请输入介于 {0} 和 {1} 之间的值。',
  validationMinLength: '请至少输入 {0} 个字符。',
  validationMaxLength: '请输入不超过 {0} 个字符。',
  validationRangeLength: '请输入长度介于 {0} 到 {1} 个字符的值。',
  validationNumber: '请输入有效的数字。',
  validationDigits: '请只输入数字。',
  validationEmail: '请输入有效的电子邮件地址。',
  validationUrl: '请输入有效的 URL。',
  validationDate: '请输入有效的日期。',
  validationDateIso: '请输入有效的日期（ISO 格式）。',
  validationCreditcard: '请输入有效的信用卡号码。',
  validationTel: '请输入有效的电话号码。',
  validationPattern: '请输入正确的值。',
  validationValidate: '请输入正确的值。',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: '关闭',
  moved: (position: { readonly x: number; readonly y: number }): string => `已移至 ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `已调整大小为 ${size.width} × ${size.height}`,
  resize: '调整大小',
  // Logical edges named for left-to-right text (`start` is the left edge).
  resizeEdge: (edge: string): string => `调整大小（${EDGES[edge] ?? edge}）`,
});

const EDGES: Readonly<Record<string, string>> = { top: '上边缘', bottom: '下边缘', start: '左边缘', end: '右边缘', topStart: '左上角', topEnd: '右上角', bottomStart: '左下角', bottomEnd: '右下角' };
