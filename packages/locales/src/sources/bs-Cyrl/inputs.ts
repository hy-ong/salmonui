// Bosnian (Cyrillic) text of the @salmonui/inputs families. Color names are feminine
// adjectives: they agree with "боја" (color).
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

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
  const lightness = l < 22 ? 'врло тамна ' : l < 38 ? 'тамна ' : l > 85 ? 'врло свијетла ' : l > 65 ? 'свијетла ' : '';
  let name: string;
  if (l < 6) name = 'црна';
  else if (l > 97) name = 'бијела';
  else if (s < 10) name = `${lightness}сива`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'наранџаста' || hue === 'црвена') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'сивкаста ' : s > 85 ? 'жива ' : ''}${brown ? 'смеђа' : hue}`;
  }
  return color.alpha < 1 ? `${name}, непрозирност ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Обриши',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Обриши',
  incomplete: 'Довршите унос вриједности.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Повећај',
  decrement: 'Смањи',
  clear: 'Обриши',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Унесите укупно {0} знак', few: 'Унесите укупно {0} знака', other: 'Унесите укупно {0} знакова' },
});

// The form follows the total ({1}), in the genitive after "од".
export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0} од {1} звјездице', few: '{0} од {1} звјездице', other: '{0} од {1} звјездица' },
  clear: 'Обриши оцјену',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Минимум',
  end: 'Максимум',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Одаберите или превуците датотеке',
  uploadAll: 'Отпреми',
  clearAll: 'Обриши',
  removeFile: 'Уклони: {0}',
  cancelFile: 'Откажи: {0}',
  retryFile: 'Покушај поново: {0}',
  filesAdded: { one: 'Додана је {0} датотека', few: 'Додане су {0} датотеке', other: 'Додано је {0} датотека' },
  queued: 'Спремно',
  uploading: 'Отпремање',
  uploaded: 'Отпремљено',
  error: 'Отпремање није успјело',
  canceled: 'Отказано',
  type: 'Врста датотеке није дозвољена',
  tooSmall: 'Мање од {0}',
  tooLarge: 'Веће од {0}',
  tooMany: { one: 'Више од {0} датотеке', few: 'Више од {0} датотеке', other: 'Више од {0} датотека' },
  upload: 'Отпремање није успјело',
  remove: 'Уклањање није успјело',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Потпис, празно',
  signed: 'Потпис, потписано',
  typeMode: 'Упишите своје име',
  typeLabel: 'Име',
  clear: 'Обриши',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Боја',
  dialog: 'Бирач боја',
  area: 'Засићеност и освијетљеност',
  colors: 'Боје',
  recentColors: 'Недавно кориштене боје',
  noColor: 'Без боје',
  apply: 'Примијени',
  cancel: 'Откажи',
  current: 'Тренутна',
  previous: 'Претходна',
  clear: 'Обриши',
  hex: 'Хекс',
  switchToSwatches: 'Прикажи узорке боја',
  switchToArea: 'Прикажи подручје боја',
  saturation: 'Засићеност',
  brightness: 'Освијетљеност',
  hue: 'Нијанса',
  alpha: 'Алфа',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Боја',
  saturation: 'Засићеност',
  brightness: 'Освијетљеност',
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
  start: 'Почни слушати',
  stop: 'Престани слушати',
  unsupported: 'Овај прегледник не подржава препознавање говора',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Пошаљи',
});
