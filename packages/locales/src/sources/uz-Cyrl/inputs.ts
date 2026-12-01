// Uzbek (Cyrillic) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read. */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'қизил'],
  [45, 'апельсинранг'],
  [70, 'сариқ'],
  [100, 'сарғиш яшил'],
  [155, 'яшил'],
  [190, 'зангори'],
  [250, 'кўк'],
  [285, 'бинафша'],
  [330, 'қирмизи'],
  [345, 'пушти'],
  [361, 'қизил'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'қизил';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'шаффоф';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'жуда тўқ ' : l < 38 ? 'тўқ ' : l > 85 ? 'жуда оч ' : l > 65 ? 'оч ' : '';
  let name: string;
  if (l < 6) name = 'қора';
  else if (l > 97) name = 'оқ';
  else if (s < 10) name = `${lightness}кулранг`;
  else {
    const hue = hueName(color.hue);
    // Hue ranges below 45 and from 345 are orange and red.
    const brown = (color.hue < 45 || color.hue >= 345) && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'кулрангтус ' : s > 85 ? 'ёрқин ' : ''}${brown ? 'жигарранг' : hue}`;
  }
  return color.alpha < 1 ? `${name}, шаффоф эмаслик ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Тозалаш',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Тозалаш',
  incomplete: 'Қийматни охиригача киритинг.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Ошириш',
  decrement: 'Камайтириш',
  clear: 'Тозалаш',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Барча {0} та белгини киритинг',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{0} / {1} юлдуз',
  clear: 'Баҳони тозалаш',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Минимум',
  end: 'Максимум',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Файлларни танланг ёки шу ерга ташланг',
  uploadAll: 'Юклаш',
  clearAll: 'Тозалаш',
  removeFile: 'Олиб ташлаш: {0}',
  cancelFile: 'Бекор қилиш: {0}',
  retryFile: 'Қайта уриниш: {0}',
  filesAdded: '{0} та файл қўшилди',
  queued: 'Тайёр',
  uploading: 'Юкланмоқда',
  uploaded: 'Юкланди',
  error: 'Юклаб бўлмади',
  canceled: 'Бекор қилинди',
  type: 'Бу турдаги файлга рухсат берилмаган',
  tooSmall: 'Энг кичик ҳажм: {0}',
  tooLarge: 'Энг катта ҳажм: {0}',
  tooMany: 'Файллар сони чегараси: {0}',
  upload: 'Юклаб бўлмади',
  remove: 'Олиб ташлаб бўлмади',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Имзо, бўш',
  signed: 'Имзо, имзоланган',
  typeMode: 'Исмингизни ёзинг',
  typeLabel: 'Исм',
  clear: 'Тозалаш',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Ранг',
  dialog: 'Ранг танлаш',
  area: 'Тўйинганлик ва ёрқинлик',
  colors: 'Ранглар',
  recentColors: 'Сўнгги ранглар',
  noColor: 'Рангсиз',
  apply: 'Қўллаш',
  cancel: 'Бекор қилиш',
  current: 'Жорий',
  previous: 'Олдинги',
  clear: 'Тозалаш',
  hex: 'HEX',
  switchToSwatches: 'Ранг намуналарини кўрсатиш',
  switchToArea: 'Ранг майдонини кўрсатиш',
  saturation: 'Тўйинганлик',
  brightness: 'Ёрқинлик',
  hue: 'Ранг туси',
  alpha: 'Альфа',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Ранг',
  saturation: 'Тўйинганлик',
  brightness: 'Ёрқинлик',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Ранг туси',
  alpha: 'Альфа',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Тозалаш',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Рангсиз',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Ранглар',
  noColor: 'Рангсиз',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Нутқни матнга айлантириш',
  start: 'Тинглашни бошлаш',
  stop: 'Тинглашни тўхтатиш',
  unsupported: 'Бу браузерда нутқни аниқлаш қўллаб-қувватланмайди',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Юбориш',
});
