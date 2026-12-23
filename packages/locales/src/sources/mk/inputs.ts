// Macedonian text of the @salmonui/inputs families. The `validation*` keys of
// every field are the `validation` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Feminine adjectives: they agree with "боја" (color). "розова" is pink,
// "виолетова" purple; "магента" and "цијан" do not change.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'црвена'],
  [45, 'портокалова'],
  [70, 'жолта'],
  [100, 'жолтозелена'],
  [155, 'зелена'],
  [190, 'цијан'],
  [250, 'сина'],
  [285, 'виолетова'],
  [330, 'магента'],
  [345, 'розова'],
  [361, 'црвена'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'црвена';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'проѕирна';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'многу темна ' : l < 38 ? 'темна ' : l > 85 ? 'многу светла ' : l > 65 ? 'светла ' : '';
  let name: string;
  if (l < 6) name = 'црна';
  else if (l > 97) name = 'бела';
  else if (s < 10) name = `${lightness}сива`;
  else {
    const brown = (color.hue < 45 || color.hue >= 345) && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'сивкаста ' : s > 85 ? 'жива ' : ''}${brown ? 'кафеава' : hueName(color.hue)}`;
  }
  return color.alpha < 1 ? `${name}, непроѕирност ${Math.round(color.alpha * 100)} %` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Исчисти',
  showPassword: 'Прикажи лозинка',
  search: 'Пребарај',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Исчисти',
  incomplete: 'Внесете ја целата вредност.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Зголеми',
  decrement: 'Намали',
  clear: 'Исчисти',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Внесете {0} знак', other: 'Внесете ги сите {0} знаци' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Број на ѕвезди: {0} од {1}',
  clear: 'Исчисти ја оценката',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Минимум',
  end: 'Максимум',
  thumb: 'Вредност {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Изберете или повлечете датотеки',
  uploadAll: 'Прикачи',
  clearAll: 'Исчисти',
  removeFile: 'Отстрани: {0}',
  cancelFile: 'Откажи: {0}',
  retryFile: 'Обиди се повторно: {0}',
  filesAdded: { one: 'Додадена е {0} датотека', other: 'Додадени се {0} датотеки' },
  preparing: 'Се обработува',
  queued: 'Подготвена',
  uploading: 'Се прикачува',
  uploaded: 'Прикачена',
  error: 'Прикачувањето не успеа',
  canceled: 'Откажана',
  type: 'Овој тип датотека не е дозволен',
  tooSmall: 'Помала од {0}',
  tooLarge: 'Поголема од {0}',
  tooMany: 'Надминат е дозволениот број датотеки: {0}',
  upload: 'Прикачувањето не успеа',
  remove: 'Отстранувањето не успеа',
  previewFile: 'Прегледај: {0}',
  downloadFile: 'Преземи: {0}',
  rejected: 'Датотеката е одбиена',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Потпис, непотпишано',
  signed: 'Потпис, потпишано',
  typeMode: 'Внесете го вашето име',
  typeLabel: 'Име',
  clear: 'Исчисти',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Боја',
  dialog: 'Избор на боја',
  area: 'Заситеност и осветленост',
  colors: 'Бои',
  recentColors: 'Неодамна користени бои',
  noColor: 'Без боја',
  apply: 'Примени',
  cancel: 'Откажи',
  current: 'Тековна',
  previous: 'Претходна',
  clear: 'Исчисти',
  hex: 'HEX',
  switchToSwatches: 'Прикажи ги примероците на бои',
  switchToArea: 'Прикажи ја површината со бои',
  saturation: 'Заситеност',
  brightness: 'Осветленост',
  hue: 'Нијанса',
  alpha: 'Алфа',
  format: 'Формат на боја',
  solid: 'Еднобојно',
  gradient: 'Градиент',
  stop: 'Точка на боја {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Боја',
  saturation: 'Заситеност',
  brightness: 'Осветленост',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Нијанса',
  alpha: 'Алфа',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Исчисти',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Без боја',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Бои',
  noColor: 'Без боја',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Говор во текст',
  start: 'Започни со слушање',
  stop: 'Запри со слушање',
  unsupported: 'Овој прелистувач не поддржува препознавање говор',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Поднеси',
});
