// Tuvan text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const RED = 'кызыл';
const ORANGE = 'кызыл-сарыг';

const HUES: readonly (readonly [number, string])[] = [
  [15, RED],
  [45, ORANGE],
  [70, 'сарыг'],
  [100, 'сарыг-ногаан'],
  [155, 'ногаан'],
  [190, 'көк-ногаан'],
  [250, 'көк'],
  [285, 'кызыл-көк'],
  [330, 'кызыл-ягаан'],
  [345, 'ягаан'],
  [361, RED],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? RED;

// The words that describe a color come before its name.
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'өттүр көстүр';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'дыка караңгы ' : l < 38 ? 'караңгы ' : l > 85 ? 'дыка чырык ' : l > 65 ? 'чырык ' : '';
  let name: string;
  if (l < 6) name = 'кара';
  else if (l > 97) name = 'ак';
  else if (s < 10) name = `${lightness}боро`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === ORANGE || hue === RED) && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'бүдүү ' : s > 85 ? 'чайынналчак ' : ''}${brown ? 'хүрең' : hue}`;
  }
  return color.alpha < 1 ? `${name}, өттүр көзүлбези ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Арыглаар',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Арыглаар',
  incomplete: 'Хемчээлди доозуп бижиңер.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Улгаттыр',
  decrement: 'Бичелээр',
  clear: 'Арыглаар',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Шупту үжүктерни киириңер. Саны: {0}',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Сылдыстар: {0} / {1}',
  clear: 'Үнелелди арыглаар',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Эң биче',
  end: 'Эң улуг',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Файлдар шилиңер азы бээр соп эккелиңер',
  uploadAll: 'Киирер',
  clearAll: 'Арыглаар',
  removeFile: 'Ап каар: {0}',
  cancelFile: 'Соксадыр: {0}',
  retryFile: 'Катап оралдажыр: {0}',
  filesAdded: 'Неметтинген файлдар: {0}',
  queued: 'Белен',
  uploading: 'Киирип турар',
  uploaded: 'Киирген',
  error: 'Киирип шыдаваан',
  canceled: 'Соксаттынган',
  type: 'Бо хевирниң файлын чөпшээревес',
  tooSmall: 'Хемчээли дыка биче, эң бичези: {0}',
  tooLarge: 'Хемчээли дыка улуг, эң улуу: {0}',
  tooMany: 'Файлдар дыка хөй, эң хөйү: {0}',
  upload: 'Киирип шыдаваан',
  remove: 'Ап каап шыдаваан',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Холдың үжүү, куруг',
  signed: 'Холдың үжүү, салдынган',
  typeMode: 'Адыңарны бижиңер',
  typeLabel: 'Ат',
  clear: 'Арыглаар',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Өң',
  dialog: 'Өң шилиири',
  area: 'Өңнүң күштүү болгаш чырыы',
  colors: 'Өңнер',
  recentColors: 'Чаа ажыглаан өңнер',
  noColor: 'Өң чок',
  apply: 'Ажыглаар',
  cancel: 'Соксадыр',
  current: 'Амгы',
  previous: 'Мурнуку',
  clear: 'Арыглаар',
  hex: 'HEX',
  switchToSwatches: 'Өң хевирлерин көргүзер',
  switchToArea: 'Өң шөлүн көргүзер',
  saturation: 'Өңнүң күштүү',
  brightness: 'Чырыы',
  hue: 'Өң',
  alpha: 'Альфа',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Өң',
  saturation: 'Өңнүң күштүү',
  brightness: 'Чырыы',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Өң',
  alpha: 'Альфа',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Арыглаар',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Өң чок',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Өңнер',
  noColor: 'Өң чок',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Үн-биле бижиир',
  start: 'Дыңнап эгелээр',
  stop: 'Дыңнаарын доктаадыр',
  unsupported: 'Бо браузерде үн танныыры чок',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Чорудар',
});
