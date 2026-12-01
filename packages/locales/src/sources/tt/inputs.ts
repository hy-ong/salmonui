// Tatar text of the @salmonui/inputs families. The `validation*` keys of every
// field are the `validation` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description in @salmonui/inputs (color.ts), in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'кызыл'],
  [45, 'кызгылт сары'],
  [70, 'сары'],
  [100, 'саргылт яшел'],
  [155, 'яшел'],
  [190, 'фирүзә'],
  [250, 'зәңгәр'],
  [285, 'шәмәхә'],
  [330, 'кызгылт шәмәхә'],
  [345, 'алсу'],
  [361, 'кызыл'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'кызыл';

/**
 * A Tatar description of a color ("куе якты яшел", "ачык соры"): the
 * modifiers come before the color and do not change. Not exported: every
 * named export of this file is a catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'үтә күренмәле';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'бик куе ' : l < 38 ? 'куе ' : l > 85 ? 'бик ачык ' : l > 65 ? 'ачык ' : '';
  let name: string;
  if (l < 6) name = 'кара';
  else if (l > 97) name = 'ак';
  else if (s < 10) name = `${lightness}соры`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'кызгылт сары' || hue === 'кызыл') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'соргылт ' : s > 85 ? 'якты ' : ''}${brown ? 'коңгырт' : hue}`;
  }
  return color.alpha < 1 ? `${name}, тоныклык ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Чистарту',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Чистарту',
  incomplete: 'Зинһар, кыйммәтне тулысынча кертегез.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Арттыру',
  decrement: 'Киметү',
  clear: 'Чистарту',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Барлык символларны кертегез ({0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{0} йолдыз, барысы {1}',
  clear: 'Бәяне чистарту',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Минимум',
  end: 'Максимум',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Файлларны сайлагыз яки монда китерегез',
  uploadAll: 'Йөкләү',
  clearAll: 'Чистарту',
  removeFile: 'Бетерү: {0}',
  cancelFile: 'Баш тарту: {0}',
  retryFile: 'Кабатлау: {0}',
  filesAdded: 'Өстәлгән файллар: {0}',
  queued: 'Әзер',
  uploading: 'Йөкләнә',
  uploaded: 'Йөкләнде',
  error: 'Йөкләп булмады',
  canceled: 'Баш тартылды',
  type: 'Бу файл төре рөхсәт ителми',
  tooSmall: 'Иң кечкенә зурлык: {0}',
  tooLarge: 'Иң зур зурлык: {0}',
  tooMany: 'Файллар саны чиктән артык (иң күбе {0})',
  upload: 'Йөкләп булмады',
  remove: 'Бетереп булмады',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Имза, буш',
  signed: 'Имза, куелган',
  typeMode: 'Исемегезне языгыз',
  typeLabel: 'Исем',
  clear: 'Чистарту',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Төс',
  dialog: 'Төс сайлау',
  area: 'Куелык һәм яктылык',
  colors: 'Төсләр',
  recentColors: 'Соңгы төсләр',
  noColor: 'Төссез',
  apply: 'Куллану',
  cancel: 'Баш тарту',
  current: 'Хәзерге',
  previous: 'Элеккеге',
  clear: 'Чистарту',
  hex: 'HEX',
  switchToSwatches: 'Төс үрнәкләрен күрсәтү',
  switchToArea: 'Төс мәйданын күрсәтү',
  saturation: 'Куелык',
  brightness: 'Яктылык',
  hue: 'Төсмер',
  alpha: 'Тоныклык',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Төс',
  saturation: 'Куелык',
  brightness: 'Яктылык',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Төсмер',
  alpha: 'Тоныклык',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Чистарту',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Төссез',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Төсләр',
  noColor: 'Төссез',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Сөйләмне текстка әйләндерү',
  start: 'Тыңлый башлау',
  stop: 'Тыңлауны туктату',
  unsupported: 'Бу браузерда сөйләмне тану мөмкин түгел',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Җибәрү',
});
