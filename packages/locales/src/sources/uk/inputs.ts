// uk text of the @salmonui/inputs families (see ../uk.ts). The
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
  [15, 'червоний'],
  [45, 'помаранчевий'],
  [70, 'жовтий'],
  [100, 'жовто-зелений'],
  [155, 'зелений'],
  [190, 'блакитний'],
  [250, 'синій'],
  [285, 'фіолетовий'],
  [330, 'пурпуровий'],
  [345, 'рожевий'],
  [361, 'червоний'],
];

/** The hue's name for the hue slider's `aria-valuetext` ("зелений"). Not exported, like `colorName`. */
const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'червоний';

/**
 * The Ukrainian description of a color for `aria-valuetext` and swatch names
 * ("темний насичений зелений", "світлий сірий", "прозорий"); the adjectives agree
 * with the masculine "колір". Not exported: every named export of this file is a
 * catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'прозорий';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'дуже темний' : l < 38 ? 'темний' : l > 85 ? 'дуже світлий' : l > 65 ? 'світлий' : '';
  let name: string;
  if (l < 6) name = 'чорний';
  else if (l > 97) name = 'білий';
  else if (s < 10) name = [lightness, 'сірий'].filter(Boolean).join(' ');
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'помаранчевий' || hue === 'червоний') && l < 38 && s < 85;
    const tone = s < 35 ? 'сіруватий' : s > 85 ? 'насичений' : '';
    name = [lightness, tone, brown ? 'коричневий' : hue].filter(Boolean).join(' ');
  }
  return color.alpha < 1 ? `${name}, непрозорість ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Очистити',
  showPassword: 'Показати пароль',
  search: 'Пошук',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Очистити',
  incomplete: 'Заповніть значення повністю.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Збільшити',
  decrement: 'Зменшити',
  clear: 'Очистити',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Введіть {0} символ', few: 'Введіть усі {0} символи', many: 'Введіть усі {0} символів', other: 'Введіть усі {0} символу' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  // "з" takes the genitive; the form follows `{1}`.
  item: { one: '{0} з {1} зірки', few: '{0} з {1} зірок', many: '{0} з {1} зірок', other: '{0} з {1} зірки' },
  clear: 'Скинути оцінку',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Мінімум',
  end: 'Максимум',
  thumb: 'Значення {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Виберіть або перетягніть файли',
  uploadAll: 'Вивантажити',
  clearAll: 'Очистити',
  removeFile: 'Вилучити: {0}',
  cancelFile: 'Скасувати вивантаження: {0}',
  retryFile: 'Повторити вивантаження: {0}',
  filesAdded: { one: 'Додано {0} файл', few: 'Додано {0} файли', many: 'Додано {0} файлів', other: 'Додано {0} файлу' },
  preparing: 'Обробляється',
  queued: 'Готово до вивантаження',
  uploading: 'Вивантаження',
  uploaded: 'Вивантажено',
  error: 'Не вдалося вивантажити',
  canceled: 'Скасовано',
  type: 'Недозволений тип файлу',
  tooSmall: 'Менше ніж {0}',
  tooLarge: 'Більше ніж {0}',
  tooMany: { one: 'Більше ніж {0} файл', few: 'Більше ніж {0} файли', many: 'Більше ніж {0} файлів', other: 'Більше ніж {0} файлу' },
  upload: 'Не вдалося вивантажити',
  remove: 'Не вдалося вилучити',
  previewFile: 'Переглянути: {0}',
  downloadFile: 'Завантажити: {0}',
  rejected: 'Файл відхилено',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Підпис, не заповнено',
  signed: 'Підпис, підписано',
  typeMode: 'Введіть ім’я',
  typeLabel: 'Ім’я',
  clear: 'Очистити',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Колір',
  dialog: 'Вибір кольору',
  area: 'Насиченість і яскравість',
  colors: 'Кольори',
  recentColors: 'Нещодавні кольори',
  noColor: 'Немає кольору',
  apply: 'Застосувати',
  cancel: 'Скасувати',
  current: 'Поточний',
  previous: 'Попередній',
  clear: 'Очистити',
  hex: 'Hex',
  switchToSwatches: 'Показати зразки кольорів',
  switchToArea: 'Показати поле кольорів',
  saturation: 'Насиченість',
  brightness: 'Яскравість',
  hue: 'Відтінок',
  alpha: 'Непрозорість',
  format: 'Формат кольору',
  solid: 'Суцільний',
  gradient: 'Градієнт',
  stop: 'Опорна точка кольору {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Колір',
  saturation: 'Насиченість',
  brightness: 'Яскравість',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Відтінок',
  alpha: 'Непрозорість',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Очистити',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Немає кольору',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Кольори',
  noColor: 'Немає кольору',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Мовлення в текст',
  start: 'Почати прослуховування',
  stop: 'Зупинити прослуховування',
  unsupported: 'Цей браузер не підтримує розпізнавання мовлення',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Надіслати',
});
