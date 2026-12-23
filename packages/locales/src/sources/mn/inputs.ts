// Mongolian (Cyrillic script) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read. */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'улаан'],
  [45, 'улбар шар'],
  [70, 'шар'],
  [100, 'шар ногоон'],
  [155, 'ногоон'],
  [190, 'хөх ногоон'],
  [250, 'хөх'],
  [285, 'нил ягаан'],
  [330, 'улаан ягаан'],
  [345, 'ягаан'],
  [361, 'улаан'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'улаан';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'тунгалаг';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'маш бараан ' : l < 38 ? 'бараан ' : l > 85 ? 'маш цайвар ' : l > 65 ? 'цайвар ' : '';
  let name: string;
  if (l < 6) name = 'хар';
  else if (l > 97) name = 'цагаан';
  else if (s < 10) name = `${lightness}саарал`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'улбар шар' || hue === 'улаан') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'саарал туяатай ' : s > 85 ? 'тод ' : ''}${brown ? 'хүрэн' : hue}`;
  }
  return color.alpha < 1 ? `${name}, тунгалаг бус байдал ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Арилгах',
  showPassword: 'Нууц үг харуулах',
  search: 'Хайх',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Арилгах',
  incomplete: 'Утгыг бүрэн оруулна уу.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Нэмэгдүүлэх',
  decrement: 'Багасгах',
  clear: 'Арилгах',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Бүх тэмдэгтийг оруулна уу (нийт {0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Од: {0} / {1}',
  clear: 'Үнэлгээг арилгах',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Хамгийн бага',
  end: 'Хамгийн их',
  thumb: 'Утга {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Файл сонгох эсвэл энд чирж оруулах',
  uploadAll: 'Байршуулах',
  clearAll: 'Арилгах',
  removeFile: 'Хасах: {0}',
  cancelFile: 'Цуцлах: {0}',
  retryFile: 'Дахин оролдох: {0}',
  filesAdded: '{0} файл нэмсэн',
  preparing: 'Боловсруулж байна',
  queued: 'Бэлэн',
  uploading: 'Байршуулж байна',
  uploaded: 'Байршуулсан',
  error: 'Байршуулж чадсангүй',
  canceled: 'Цуцалсан',
  type: 'Энэ төрлийн файлыг зөвшөөрөхгүй',
  tooSmall: 'Файл хэт жижиг байна (хамгийн багадаа {0})',
  tooLarge: 'Файл хэт том байна (хамгийн ихдээ {0})',
  tooMany: 'Файлын тоо хэт их байна (хамгийн ихдээ {0})',
  upload: 'Байршуулж чадсангүй',
  remove: 'Хасаж чадсангүй',
  previewFile: 'Урьдчилан харах: {0}',
  downloadFile: 'Татаж авах: {0}',
  rejected: 'Файлыг хүлээн авсангүй',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Гарын үсэг, хоосон',
  signed: 'Гарын үсэг, зурсан',
  typeMode: 'Нэрээ бичих',
  typeLabel: 'Нэр',
  clear: 'Арилгах',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Өнгө',
  dialog: 'Өнгө сонгогч',
  area: 'Ханалт ба гэрэлтэлт',
  colors: 'Өнгөнүүд',
  recentColors: 'Сүүлд хэрэглэсэн өнгөнүүд',
  noColor: 'Өнгөгүй',
  apply: 'Хэрэглэх',
  cancel: 'Цуцлах',
  current: 'Одоогийн',
  previous: 'Өмнөх',
  clear: 'Арилгах',
  hex: 'Hex код',
  switchToSwatches: 'Өнгөний дээжүүдийг харуулах',
  switchToArea: 'Өнгөний талбайг харуулах',
  saturation: 'Өнгөний ханалт',
  brightness: 'Гэрэлтэлт',
  hue: 'Өнгөний аяс',
  alpha: 'Альфа',
  format: 'Өнгөний формат',
  solid: 'Нэг өнгө',
  gradient: 'Градиент',
  stop: 'Өнгөний цэг {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Өнгө',
  saturation: 'Өнгөний ханалт',
  brightness: 'Гэрэлтэлт',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Өнгөний аяс',
  alpha: 'Альфа',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Арилгах',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Өнгөгүй',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Өнгөнүүд',
  noColor: 'Өнгөгүй',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Яриаг текст болгох',
  start: 'Сонсож эхлэх',
  stop: 'Сонсохоо зогсоох',
  unsupported: 'Энэ хөтөч яриа танихыг дэмждэггүй',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Илгээх',
});
