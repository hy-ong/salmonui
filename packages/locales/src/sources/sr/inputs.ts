// Serbian (Cyrillic, Ekavian) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Color names are feminine ("боја"), and so are the adjectives before them.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'црвена'],
  [45, 'наранџаста'],
  [70, 'жута'],
  [100, 'жутозелена'],
  [155, 'зелена'],
  [190, 'цијан'],
  [250, 'плава'],
  [285, 'љубичаста'],
  [330, 'магента'],
  [345, 'ружичаста'],
  [361, 'црвена'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'црвена';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'прозирна';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'веома тамна ' : l < 38 ? 'тамна ' : l > 85 ? 'веома светла ' : l > 65 ? 'светла ' : '';
  let name: string;
  if (l < 6) name = 'црна';
  else if (l > 97) name = 'бела';
  else if (s < 10) name = `${lightness}сива`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'наранџаста' || hue === 'црвена') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'сивкаста ' : s > 85 ? 'јарка ' : ''}${brown ? 'браон' : hue}`;
  }
  return color.alpha < 1 ? `${name}, непрозирност ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Обриши',
  showPassword: 'Прикажи лозинку',
  search: 'Претражи',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Обриши',
  incomplete: 'Унесите целу вредност.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Повећај',
  decrement: 'Смањи',
  clear: 'Обриши',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Унесите све знакове (укупно: {0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Број звездица: {0} од {1}',
  clear: 'Обриши оцену',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Минимум',
  end: 'Максимум',
  thumb: 'Вредност {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Изаберите или превуците датотеке',
  uploadAll: 'Отпреми',
  clearAll: 'Обриши',
  removeFile: 'Уклони: {0}',
  cancelFile: 'Откажи: {0}',
  retryFile: 'Покушај поново: {0}',
  filesAdded: {
    one: 'Додата је {0} датотека',
    few: 'Додате су {0} датотеке',
    other: 'Додато је {0} датотека',
  },
  preparing: 'Обрађује се',
  queued: 'Спремно',
  uploading: 'Отпремање',
  uploaded: 'Отпремљено',
  error: 'Отпремање није успело',
  canceled: 'Отказано',
  type: 'Тип датотеке није дозвољен',
  tooSmall: 'Мање од {0}',
  tooLarge: 'Веће од {0}',
  tooMany: {
    one: 'Више од {0} датотеке',
    few: 'Више од {0} датотеке',
    other: 'Више од {0} датотека',
  },
  upload: 'Отпремање није успело',
  remove: 'Уклањање није успело',
  previewFile: 'Прегледај: {0}',
  downloadFile: 'Преузми: {0}',
  rejected: 'Датотека је одбијена',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Потпис, празно',
  signed: 'Потпис, потписано',
  typeMode: 'Унесите своје име',
  typeLabel: 'Име',
  clear: 'Обриши',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Боја',
  dialog: 'Бирач боја',
  area: 'Засићеност и осветљеност',
  colors: 'Боје',
  recentColors: 'Недавне боје',
  noColor: 'Без боје',
  apply: 'Примени',
  cancel: 'Откажи',
  current: 'Тренутна',
  previous: 'Претходна',
  clear: 'Обриши',
  hex: 'Hex',
  switchToSwatches: 'Прикажи узорке боја',
  switchToArea: 'Прикажи поље боја',
  saturation: 'Засићеност',
  brightness: 'Осветљеност',
  hue: 'Нијанса',
  alpha: 'Алфа',
  format: 'Формат боје',
  solid: 'Једнобојно',
  gradient: 'Прелив',
  stop: 'Тачка боје {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Боја',
  saturation: 'Засићеност',
  brightness: 'Осветљеност',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Нијанса',
  alpha: 'Алфа',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Обриши',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Без боје',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Боје',
  noColor: 'Без боје',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Претварање говора у текст',
  start: 'Почни слушање',
  stop: 'Заустави слушање',
  unsupported: 'Овај прегледач не подржава препознавање говора',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Пошаљи',
});
