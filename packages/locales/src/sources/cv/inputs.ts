// Chuvash text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'хӗрлӗ'],
  [45, 'хӗрлӗрех сарӑ'],
  [70, 'сарӑ'],
  [100, 'сарӑрах симӗс'],
  [155, 'симӗс'],
  [190, 'симӗсрех кӑвак'],
  [250, 'кӑвак'],
  [285, 'фиолетлӑ'],
  [330, 'пурпурлӑ'],
  [345, 'кӗрен'],
  [361, 'хӗрлӗ'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'хӗрлӗ';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'витӗр курӑнакан';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'питӗ тӗксӗм ' : l < 38 ? 'тӗксӗм ' : l > 85 ? 'питӗ ҫутӑ ' : l > 65 ? 'ҫутӑ ' : '';
  let name: string;
  if (l < 6) name = 'хура';
  else if (l > 97) name = 'шурӑ';
  else if (s < 10) name = `${lightness}сӑрӑ`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'хӗрлӗрех сарӑ' || hue === 'хӗрлӗ') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'сӑрӑрах ' : s > 85 ? 'ҫивӗч ' : ''}${brown ? 'хӑмӑр' : hue}`;
  }
  return color.alpha < 1 ? `${name}, витӗр курӑнманни ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Тасат',
  showPassword: 'Паролĕ кăтарт',
  search: 'Шыра',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Тасат',
  incomplete: 'Пӗлтерӗше вӗҫне ҫити кӗртӗр.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Пысӑклат',
  decrement: 'Пӗчӗклет',
  clear: 'Тасат',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Пӗтӗм символа кӗртӗр: {0}',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Ҫӑлтӑрсем: {0} / {1}',
  clear: 'Хака тасат',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Чи пӗчӗкки',
  end: 'Чи пысӑкки',
  thumb: 'Пӗлтерӗш {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Файлсене суйлӑр е кунта туртса хурӑр',
  uploadAll: 'Тие',
  clearAll: 'Тасат',
  removeFile: 'Кӑлар: {0}',
  cancelFile: 'Пӑрахӑҫла: {0}',
  retryFile: 'Тепре хӑтлан: {0}',
  filesAdded: '{0} файл хушнӑ',
  preparing: 'Ӗҫленет',
  queued: 'Хатӗр',
  uploading: 'Тиенет',
  uploaded: 'Тиенӗ',
  error: 'Тиеме май килмерӗ',
  canceled: 'Пӑрахӑҫланӑ',
  type: 'Кун йышши файл юрамасть',
  tooSmall: 'Файл ытла пӗчӗк, чи пӗчӗк виҫе: {0}',
  tooLarge: 'Файл ытла пысӑк, чи пысӑк виҫе: {0}',
  tooMany: 'Файл ытла нумай, чи нумаййи: {0}',
  upload: 'Тиеме май килмерӗ',
  remove: 'Кӑларса пӑрахма май килмерӗ',
  previewFile: 'Умкурӑм: {0}',
  downloadFile: 'Тиесе ил: {0}',
  rejected: 'Файла йышӑнман',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Алӑ пусни, пушӑ',
  signed: 'Алӑ пусни, алӑ пуснӑ',
  typeMode: 'Ятӑра ҫырӑр',
  typeLabel: 'Ят',
  clear: 'Тасат',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Тӗс',
  dialog: 'Тӗс суйламалли',
  area: 'Тӗс вӑйӗ тата ҫутӑлӑх',
  colors: 'Тӗссем',
  recentColors: 'Нумай пулмасть усӑ курнӑ тӗссем',
  noColor: 'Тӗссӗр',
  apply: 'Усӑ кур',
  cancel: 'Пӑрахӑҫла',
  current: 'Хальхи',
  previous: 'Умӗнхи',
  clear: 'Тасат',
  hex: 'Hex',
  switchToSwatches: 'Тӗс тӗслӗхӗсене кӑтарт',
  switchToArea: 'Тӗс хирне кӑтарт',
  saturation: 'Тӗс вӑйӗ',
  brightness: 'Ҫутӑлӑх',
  hue: 'Тӗс сӗмӗ',
  alpha: 'Витӗр курӑнманни',
  format: 'Тӗс форматӗ',
  solid: 'Пӗр тӗслӗ',
  gradient: 'Градиент',
  stop: 'Тӗс пӑнчӗ {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Тӗс',
  saturation: 'Тӗс вӑйӗ',
  brightness: 'Ҫутӑлӑх',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Тӗс сӗмӗ',
  alpha: 'Витӗр курӑнманни',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Тасат',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Тӗссӗр',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Тӗссем',
  noColor: 'Тӗссӗр',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Калаҫӑва текст туни',
  start: 'Итлеме пуҫла',
  stop: 'Итлеме чарӑн',
  unsupported: 'Ку браузер калаҫӑва палласа илеймест',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Яр',
});
