// Vietnamese text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read. */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'đỏ'],
  [45, 'cam'],
  [70, 'vàng'],
  [100, 'vàng lục'],
  [155, 'xanh lục'],
  [190, 'xanh lơ'],
  [250, 'xanh lam'],
  [285, 'tím'],
  [330, 'hồng cánh sen'],
  [345, 'hồng'],
  [361, 'đỏ'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'đỏ';

// Modifiers follow the hue: "xanh lam xám rất đậm".
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'trong suốt';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' rất đậm' : l < 38 ? ' đậm' : l > 85 ? ' rất nhạt' : l > 65 ? ' nhạt' : '';
  let name: string;
  if (l < 6) name = 'đen';
  else if (l > 97) name = 'trắng';
  else if (s < 10) name = `xám${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'cam' || hue === 'đỏ') && l < 38 && s < 85;
    name = `${brown ? 'nâu' : hue}${s < 35 ? ' xám' : s > 85 ? ' rực' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, độ mờ đục ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Xóa',
  showPassword: 'Hiện mật khẩu',
  search: 'Tìm kiếm',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Xóa',
  incomplete: 'Vui lòng nhập đầy đủ giá trị.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Tăng',
  decrement: 'Giảm',
  clear: 'Xóa',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Nhập đủ {0} ký tự',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{0}/{1} sao',
  clear: 'Xóa xếp hạng',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Tối thiểu',
  end: 'Tối đa',
  thumb: 'Giá trị {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Chọn hoặc thả tệp vào đây',
  uploadAll: 'Tải lên',
  clearAll: 'Xóa',
  removeFile: 'Gỡ bỏ {0}',
  cancelFile: 'Hủy {0}',
  retryFile: 'Thử lại {0}',
  filesAdded: 'Đã thêm {0} tệp',
  preparing: 'Đang xử lý',
  queued: 'Sẵn sàng',
  uploading: 'Đang tải lên',
  uploaded: 'Đã tải lên',
  error: 'Tải lên thất bại',
  canceled: 'Đã hủy',
  type: 'Loại tệp không được phép',
  tooSmall: 'Nhỏ hơn {0}',
  tooLarge: 'Lớn hơn {0}',
  tooMany: 'Nhiều hơn {0} tệp',
  upload: 'Tải lên thất bại',
  remove: 'Gỡ bỏ thất bại',
  previewFile: 'Xem trước {0}',
  downloadFile: 'Tải xuống {0}',
  rejected: 'Tệp bị từ chối',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Chữ ký, trống',
  signed: 'Chữ ký, đã ký',
  typeMode: 'Nhập tên của bạn',
  typeLabel: 'Tên',
  clear: 'Xóa',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Màu',
  dialog: 'Bộ chọn màu',
  area: 'Độ bão hòa và độ sáng',
  colors: 'Các màu',
  recentColors: 'Màu gần đây',
  noColor: 'Không màu',
  apply: 'Áp dụng',
  cancel: 'Hủy',
  current: 'Hiện tại',
  previous: 'Trước đó',
  clear: 'Xóa',
  hex: 'Hex',
  switchToSwatches: 'Hiện các mẫu màu',
  switchToArea: 'Hiện vùng chọn màu',
  saturation: 'Độ bão hòa',
  brightness: 'Độ sáng',
  hue: 'Sắc độ',
  alpha: 'Alpha',
  format: 'Định dạng màu',
  solid: 'Đơn sắc',
  gradient: 'Chuyển màu',
  stop: 'Điểm dừng màu {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Màu',
  saturation: 'Độ bão hòa',
  brightness: 'Độ sáng',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Sắc độ',
  alpha: 'Alpha',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Xóa',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Không màu',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Các màu',
  noColor: 'Không màu',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Chuyển giọng nói thành văn bản',
  start: 'Bắt đầu nghe',
  stop: 'Dừng nghe',
  unsupported: 'Trình duyệt này không hỗ trợ nhận dạng giọng nói',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Gửi',
});
