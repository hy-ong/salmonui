// Buryat text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'улаан'],
  [45, 'улаабтар шара'],
  [70, 'шара'],
  [100, 'шарабтар ногоон'],
  [155, 'ногоон'],
  [190, 'сэнхир ногоон'],
  [250, 'хүхэ'],
  [285, 'ягаабтар хүхэ'],
  [330, 'ягаан улаан'],
  [345, 'ягаан'],
  [361, 'улаан'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'улаан';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'тунгалаг';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'тон бараан ' : l < 38 ? 'бараан ' : l > 85 ? 'тон сайбар ' : l > 65 ? 'сайбар ' : '';
  let name: string;
  if (l < 6) name = 'хара';
  else if (l > 97) name = 'сагаан';
  else if (s < 10) name = `${lightness}буурал`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'улаабтар шара' || hue === 'улаан') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'бууралдуу ' : s > 85 ? 'тод ' : ''}${brown ? 'хүрэн' : hue}`;
  }
  return color.alpha < 1 ? `${name}, тунгалаг бэшэ байдал ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Сэбэрлэхэ',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Сэбэрлэхэ',
  incomplete: 'Удхые бүрин оруулагты.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Ехэдхэхэ',
  decrement: 'Багадхаха',
  clear: 'Сэбэрлэхэ',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Бүхы тэмдэгүүдые оруулагты: {0}',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Одод: {0} / {1}',
  clear: 'Сэгнэлтэ сэбэрлэхэ',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Минимум',
  end: 'Максимум',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Файлнуудые шэлэгты али энээндэ абаашажа табигты',
  uploadAll: 'Ашаалха',
  clearAll: 'Сэбэрлэхэ',
  removeFile: 'Хасаха: {0}',
  cancelFile: 'Болюулха: {0}',
  retryFile: 'Дахин оролдохо: {0}',
  filesAdded: 'Нэмэгдэһэн файлнууд: {0}',
  queued: 'Бэлэн',
  uploading: 'Ашаалжа байна',
  uploaded: 'Ашаалагдаа',
  error: 'Ашаалжа шадабагүй',
  canceled: 'Болюулагдаа',
  type: 'Энэ файлай түрэл зүбшөөрэгдөөгүй',
  tooSmall: 'Эгээл бага хэмжээнһээ бага: {0}',
  tooLarge: 'Эгээл ехэ хэмжээнһээ ехэ: {0}',
  tooMany: 'Файлнууд хэтэ олон (олондоо {0})',
  upload: 'Ашаалжа шадабагүй',
  remove: 'Хасажа шадабагүй',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Гарай үзэг, хооһон',
  signed: 'Гарай үзэг, табигдаһан',
  typeMode: 'Нэрэеэ бэшэгты',
  typeLabel: 'Нэрэ',
  clear: 'Сэбэрлэхэ',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Үнгэ',
  dialog: 'Үнгэ шэлэхэ',
  area: 'Үнгын шэнгэн ба гэрэлтэлгэ',
  colors: 'Үнгэнүүд',
  recentColors: 'Һүүлэй үнгэнүүд',
  noColor: 'Үнгэгүй',
  apply: 'Хэрэглэхэ',
  cancel: 'Болюулха',
  current: 'Мүнөөнэй',
  previous: 'Урдахи',
  clear: 'Сэбэрлэхэ',
  hex: 'HEX',
  switchToSwatches: 'Үнгын жэшээнүүдые харуулха',
  switchToArea: 'Үнгын талмай харуулха',
  saturation: 'Үнгын шэнгэн',
  brightness: 'Гэрэлтэлгэ',
  hue: 'Үнгын үнгэлэлгэ',
  alpha: 'Альфа',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Үнгэ',
  saturation: 'Үнгын шэнгэн',
  brightness: 'Гэрэлтэлгэ',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Үнгын үнгэлэлгэ',
  alpha: 'Альфа',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Сэбэрлэхэ',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Үнгэгүй',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Үнгэнүүд',
  noColor: 'Үнгэгүй',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Хэлэһэн үгые текст болгохо',
  start: 'Шагнажа эхилхэ',
  stop: 'Шагналга зогсооха',
  unsupported: 'Энэ браузер хэлэһэн үгэ танихагүй',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Эльгээхэ',
});
