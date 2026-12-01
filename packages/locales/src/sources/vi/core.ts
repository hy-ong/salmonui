// Vietnamese text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Trường này là bắt buộc.',
  validationMin: 'Vui lòng nhập giá trị lớn hơn hoặc bằng {0}.',
  validationMax: 'Vui lòng nhập giá trị nhỏ hơn hoặc bằng {0}.',
  validationRange: 'Vui lòng nhập giá trị từ {0} đến {1}.',
  validationMinLength: 'Vui lòng nhập ít nhất {0} ký tự.',
  validationMaxLength: 'Vui lòng nhập tối đa {0} ký tự.',
  validationRangeLength: 'Vui lòng nhập từ {0} đến {1} ký tự.',
  validationNumber: 'Vui lòng nhập một số hợp lệ.',
  validationDigits: 'Vui lòng chỉ nhập chữ số.',
  validationEmail: 'Vui lòng nhập địa chỉ email hợp lệ.',
  validationUrl: 'Vui lòng nhập URL hợp lệ.',
  validationDate: 'Vui lòng nhập ngày hợp lệ.',
  validationDateIso: 'Vui lòng nhập ngày hợp lệ (ISO).',
  validationCreditcard: 'Vui lòng nhập số thẻ tín dụng hợp lệ.',
  validationTel: 'Vui lòng nhập số điện thoại hợp lệ.',
  validationPattern: 'Vui lòng nhập giá trị đúng.',
  validationValidate: 'Vui lòng nhập giá trị đúng.',
});

// "start" and "end" are logical edges: Vietnamese is left to right.
const EDGES: Readonly<Record<string, string>> = {
  top: 'cạnh trên',
  bottom: 'cạnh dưới',
  start: 'cạnh trái',
  end: 'cạnh phải',
  topStart: 'góc trên bên trái',
  topEnd: 'góc trên bên phải',
  bottomStart: 'góc dưới bên trái',
  bottomEnd: 'góc dưới bên phải',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Đóng',
  moved: (position: { readonly x: number; readonly y: number }): string => `Đã di chuyển đến ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Đã đổi kích thước thành ${size.width} × ${size.height}`,
  resize: 'Đổi kích thước',
  resizeEdge: (edge: string): string => `Đổi kích thước (${EDGES[edge] ?? edge})`,
});
