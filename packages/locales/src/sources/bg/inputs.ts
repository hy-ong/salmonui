// Bulgarian text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Color names are neuter nouns, and the adjectives before them agree.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'червено'],
  [45, 'оранжево'],
  [70, 'жълто'],
  [100, 'жълто-зелено'],
  [155, 'зелено'],
  [190, 'цианово'],
  [250, 'синьо'],
  [285, 'лилаво'],
  [330, 'пурпурно'],
  [345, 'розово'],
  [361, 'червено'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'червено';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'прозрачно';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'много тъмно ' : l < 38 ? 'тъмно ' : l > 85 ? 'много светло ' : l > 65 ? 'светло ' : '';
  let name: string;
  if (l < 6) name = 'черно';
  else if (l > 97) name = 'бяло';
  else if (s < 10) name = `${lightness}сиво`;
  else {
    const brown = (color.hue < 45 || color.hue >= 345) && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'сивкаво ' : s > 85 ? 'наситено ' : ''}${brown ? 'кафяво' : hueName(color.hue)}`;
  }
  return color.alpha < 1 ? `${name}, непрозрачност ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Изчистване',
  showPassword: 'Показване на паролата',
  search: 'Търсене',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Изчистване',
  incomplete: 'Попълнете цялата стойност.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Увеличаване',
  decrement: 'Намаляване',
  clear: 'Изчистване',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Въведете {0} знак', other: 'Въведете всички {0} знака' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Звезди: {0} от {1}',
  clear: 'Изчистване на оценката',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Минимум',
  end: 'Максимум',
  thumb: 'Стойност {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Изберете или пуснете файлове тук',
  uploadAll: 'Качване',
  clearAll: 'Изчистване',
  removeFile: 'Премахване на {0}',
  cancelFile: 'Отказ за {0}',
  retryFile: 'Нов опит за {0}',
  filesAdded: { one: 'Добавен е {0} файл', other: 'Добавени са {0} файла' },
  preparing: 'Обработва се',
  queued: 'В готовност',
  uploading: 'Качване',
  uploaded: 'Качено',
  error: 'Неуспешно качване',
  canceled: 'Отменено',
  type: 'Този тип файл не е разрешен',
  tooSmall: 'По-малко от {0}',
  tooLarge: 'По-голямо от {0}',
  tooMany: { one: 'Повече от {0} файл', other: 'Повече от {0} файла' },
  upload: 'Неуспешно качване',
  remove: 'Неуспешно премахване',
  previewFile: 'Преглед на {0}',
  downloadFile: 'Изтегляне на {0}',
  rejected: 'Файлът е отхвърлен',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Подпис, празно поле',
  signed: 'Подпис, положен',
  typeMode: 'Въведете името си',
  typeLabel: 'Име',
  clear: 'Изчистване',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Цвят',
  dialog: 'Избор на цвят',
  area: 'Наситеност и яркост',
  colors: 'Цветове',
  recentColors: 'Последно използвани цветове',
  noColor: 'Без цвят',
  apply: 'Прилагане',
  cancel: 'Отказ',
  current: 'Текущ',
  previous: 'Предишен',
  clear: 'Изчистване',
  hex: 'Hex',
  switchToSwatches: 'Показване на цветовите мостри',
  switchToArea: 'Показване на цветовата област',
  saturation: 'Наситеност',
  brightness: 'Яркост',
  hue: 'Нюанс',
  alpha: 'Алфа',
  format: 'Цветови формат',
  solid: 'Плътен',
  gradient: 'Градиент',
  stop: 'Цветова точка {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Цвят',
  saturation: 'Наситеност',
  brightness: 'Яркост',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Нюанс',
  alpha: 'Алфа',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Изчистване',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Без цвят',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Цветове',
  noColor: 'Без цвят',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Преобразуване на реч в текст',
  start: 'Начало на слушането',
  stop: 'Спиране на слушането',
  unsupported: 'Разпознаването на реч не се поддържа от този браузър',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Изпращане',
});
