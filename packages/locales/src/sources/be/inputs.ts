// Belarusian text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

type Color = Parameters<LocalePack['colorPicker']['colorName']>[0];

// Every name is a masculine adjective, so that the words before it agree.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'чырвоны'],
  [45, 'аранжавы'],
  [70, 'жоўты'],
  [100, 'жоўта-зялёны'],
  [155, 'зялёны'],
  [190, 'блакітны'],
  [250, 'сіні'],
  [285, 'фіялетавы'],
  [330, 'пурпурны'],
  [345, 'ружовы'],
  [361, 'чырвоны'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'чырвоны';

function colorName(color: Color): string {
  if (color.alpha === 0) return 'празрысты';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'вельмі цёмны ' : l < 38 ? 'цёмны ' : l > 85 ? 'вельмі светлы ' : l > 65 ? 'светлы ' : '';
  let name: string;
  if (l < 6) name = 'чорны';
  else if (l > 97) name = 'белы';
  else if (s < 10) name = `${lightness}шэры`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'аранжавы' || hue === 'чырвоны') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'шараваты ' : s > 85 ? 'яркі ' : ''}${brown ? 'карычневы' : hue}`;
  }
  return color.alpha < 1 ? `${name}, непразрыстасць ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Ачысціць',
  showPassword: 'Паказаць пароль',
  search: 'Пошук',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Ачысціць',
  incomplete: 'Увядзіце значэнне цалкам.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Павялічыць',
  decrement: 'Паменшыць',
  clear: 'Ачысціць',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Запоўніце ўсе знакі: {0}',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0} з {1} зоркі', few: '{0} з {1} зорак', many: '{0} з {1} зорак', other: '{0} з {1} зоркі' },
  clear: 'Скінуць ацэнку',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Мінімум',
  end: 'Максімум',
  thumb: 'Значэнне {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Выберыце або перацягніце файлы',
  uploadAll: 'Запампаваць',
  clearAll: 'Ачысціць',
  removeFile: 'Выдаліць: {0}',
  cancelFile: 'Скасаваць: {0}',
  retryFile: 'Паспрабаваць зноў: {0}',
  filesAdded: { one: 'Дададзены {0} файл', few: 'Дададзены {0} файлы', many: 'Дададзена {0} файлаў', other: 'Дададзена {0} файла' },
  preparing: 'Апрацоўваецца',
  queued: 'Гатова да запампоўвання',
  uploading: 'Запампоўваецца',
  uploaded: 'Запампавана',
  error: 'Не ўдалося запампаваць',
  canceled: 'Скасавана',
  type: 'Недазволены тып файла',
  tooSmall: 'Памер меншы за {0}',
  tooLarge: 'Памер большы за {0}',
  tooMany: { one: 'Больш за {0} файл', few: 'Больш за {0} файлы', many: 'Больш за {0} файлаў', other: 'Больш за {0} файла' },
  upload: 'Не ўдалося запампаваць',
  remove: 'Не ўдалося выдаліць',
  previewFile: 'Папярэдні прагляд: {0}',
  downloadFile: 'Спампаваць: {0}',
  rejected: 'Файл адхілены',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Подпіс, пуста',
  signed: 'Подпіс, падпісана',
  typeMode: 'Увесці імя',
  typeLabel: 'Імя',
  clear: 'Ачысціць',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Колер',
  dialog: 'Выбар колеру',
  area: 'Насычанасць і яркасць',
  colors: 'Колеры',
  recentColors: 'Нядаўнія колеры',
  noColor: 'Без колеру',
  apply: 'Ужыць',
  cancel: 'Скасаваць',
  current: 'Бягучы',
  previous: 'Папярэдні',
  clear: 'Ачысціць',
  hex: 'Hex',
  switchToSwatches: 'Паказаць узоры колераў',
  switchToArea: 'Паказаць поле выбару колеру',
  saturation: 'Насычанасць',
  brightness: 'Яркасць',
  hue: 'Адценне',
  alpha: 'Альфа-канал',
  format: 'Фармат колеру',
  solid: 'Суцэльны',
  gradient: 'Градыент',
  stop: 'Кропка колеру {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Колер',
  saturation: 'Насычанасць',
  brightness: 'Яркасць',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Адценне',
  alpha: 'Альфа-канал',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Ачысціць',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Без колеру',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Колеры',
  noColor: 'Без колеру',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Пераўтварэнне маўлення ў тэкст',
  start: 'Пачаць слухаць',
  stop: 'Спыніць слуханне',
  unsupported: 'Гэты браўзер не падтрымлівае распазнаванне маўлення',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Адправіць',
});
