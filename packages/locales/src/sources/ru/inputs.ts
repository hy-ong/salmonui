// ru text of the @salmonui/inputs families (see ../ru.ts). The
// `validation*` keys of every field are the `validation` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so core needs no inputs types). */
export interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description in @salmonui/inputs (color.ts), in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'красный'],
  [45, 'оранжевый'],
  [70, 'жёлтый'],
  [100, 'жёлто-зелёный'],
  [155, 'зелёный'],
  [190, 'голубой'],
  [250, 'синий'],
  [285, 'фиолетовый'],
  [330, 'пурпурный'],
  [345, 'розовый'],
  [361, 'красный'],
];

/** The hue's name for the hue slider's `aria-valuetext` ("зелёный"). Not exported, like `colorName`. */
const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'красный';

/**
 * The Russian description of a color for `aria-valuetext` and swatch names
 * ("тёмный насыщенный зелёный", "светлый серый", "прозрачный"); the adjectives agree
 * with the masculine "цвет". Not exported: every named export of this file is a
 * catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'прозрачный';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'очень тёмный' : l < 38 ? 'тёмный' : l > 85 ? 'очень светлый' : l > 65 ? 'светлый' : '';
  let name: string;
  if (l < 6) name = 'чёрный';
  else if (l > 97) name = 'белый';
  else if (s < 10) name = [lightness, 'серый'].filter(Boolean).join(' ');
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'оранжевый' || hue === 'красный') && l < 38 && s < 85;
    const tone = s < 35 ? 'сероватый' : s > 85 ? 'насыщенный' : '';
    name = [lightness, tone, brown ? 'коричневый' : hue].filter(Boolean).join(' ');
  }
  return color.alpha < 1 ? `${name}, непрозрачность ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Очистить',
  showPassword: 'Показать пароль',
  search: 'Поиск',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Очистить',
  incomplete: 'Заполните значение полностью.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Увеличить',
  decrement: 'Уменьшить',
  clear: 'Очистить',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Введите {0} символ', few: 'Введите все {0} символа', many: 'Введите все {0} символов', other: 'Введите все {0} символа' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  // "из" takes the genitive; the form follows `{1}`.
  item: { one: '{0} из {1} звезды', few: '{0} из {1} звёзд', many: '{0} из {1} звёзд', other: '{0} из {1} звезды' },
  clear: 'Сбросить оценку',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Минимум',
  end: 'Максимум',
  thumb: 'Значение {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Выберите или перетащите файлы',
  uploadAll: 'Загрузить',
  clearAll: 'Очистить',
  removeFile: 'Удалить: {0}',
  cancelFile: 'Отменить загрузку: {0}',
  retryFile: 'Повторить загрузку: {0}',
  filesAdded: { one: 'Добавлен {0} файл', few: 'Добавлено {0} файла', many: 'Добавлено {0} файлов', other: 'Добавлено {0} файла' },
  preparing: 'Обрабатывается',
  queued: 'Готово к загрузке',
  uploading: 'Загрузка',
  uploaded: 'Загружено',
  error: 'Не удалось загрузить',
  canceled: 'Отменено',
  type: 'Недопустимый тип файла',
  tooSmall: 'Меньше {0}',
  tooLarge: 'Больше {0}',
  tooMany: { one: 'Больше {0} файла', few: 'Больше {0} файлов', many: 'Больше {0} файлов', other: 'Больше {0} файла' },
  upload: 'Не удалось загрузить',
  remove: 'Не удалось удалить',
  previewFile: 'Предпросмотр: {0}',
  downloadFile: 'Скачать: {0}',
  rejected: 'Файл отклонён',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Подпись, не заполнено',
  signed: 'Подпись, подписано',
  typeMode: 'Введите имя',
  typeLabel: 'Имя',
  clear: 'Очистить',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Цвет',
  dialog: 'Выбор цвета',
  area: 'Насыщенность и яркость',
  colors: 'Цвета',
  recentColors: 'Недавние цвета',
  noColor: 'Нет цвета',
  apply: 'Применить',
  cancel: 'Отмена',
  current: 'Текущий',
  previous: 'Предыдущий',
  clear: 'Очистить',
  hex: 'Hex',
  switchToSwatches: 'Показать образцы цветов',
  switchToArea: 'Показать цветовое поле',
  saturation: 'Насыщенность',
  brightness: 'Яркость',
  hue: 'Оттенок',
  alpha: 'Непрозрачность',
  format: 'Формат цвета',
  solid: 'Сплошной',
  gradient: 'Градиент',
  stop: 'Опорная точка цвета {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Цвет',
  saturation: 'Насыщенность',
  brightness: 'Яркость',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Оттенок',
  alpha: 'Непрозрачность',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Очистить',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Нет цвета',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Цвета',
  noColor: 'Нет цвета',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Речь в текст',
  start: 'Начать прослушивание',
  stop: 'Остановить прослушивание',
  unsupported: 'Этот браузер не поддерживает распознавание речи',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Отправить',
});
