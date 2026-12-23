// Belarusian (Taraškievica) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

type Color = Parameters<LocalePack['colorPicker']['colorName']>[0];

// Every name is a masculine adjective, so that the words before it agree.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'чырвоны'],
  [45, 'памаранчавы'],
  [70, 'жоўты'],
  [100, 'жоўта-зялёны'],
  [155, 'зялёны'],
  [190, 'блакітны'],
  [250, 'сіні'],
  [285, 'фіялетавы'],
  [330, 'пурпуровы'],
  [345, 'ружовы'],
  [361, 'чырвоны'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'чырвоны';

function colorName(color: Color): string {
  if (color.alpha === 0) return 'празрысты';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'вельмі цёмны ' : l < 38 ? 'цёмны ' : l > 85 ? 'вельмі сьветлы ' : l > 65 ? 'сьветлы ' : '';
  let name: string;
  if (l < 6) name = 'чорны';
  else if (l > 97) name = 'белы';
  else if (s < 10) name = `${lightness}шэры`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'памаранчавы' || hue === 'чырвоны') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'шараваты ' : s > 85 ? 'яркі ' : ''}${brown ? 'брунатны' : hue}`;
  }
  return color.alpha < 1 ? `${name}, непразрыстасьць ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Ачысьціць',
  showPassword: 'Паказаць пароль',
  search: 'Пошук',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Ачысьціць',
  incomplete: 'Увядзіце значэньне цалкам.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Павялічыць',
  decrement: 'Паменшыць',
  clear: 'Ачысьціць',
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
  end: 'Максымум',
  thumb: 'Значэньне {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Абярыце ці перацягніце файлы',
  uploadAll: 'Запампаваць',
  clearAll: 'Ачысьціць',
  removeFile: 'Выдаліць: {0}',
  cancelFile: 'Скасаваць: {0}',
  retryFile: 'Паспрабаваць ізноў: {0}',
  filesAdded: { one: 'Дададзены {0} файл', few: 'Дададзеныя {0} файлы', many: 'Дададзена {0} файлаў', other: 'Дададзена {0} файлу' },
  preparing: 'Апрацоўваецца',
  queued: 'Гатова да запампоўваньня',
  uploading: 'Запампоўваецца',
  uploaded: 'Запампавана',
  error: 'Не атрымалася запампаваць',
  canceled: 'Скасавана',
  type: 'Недазволены тып файлу',
  tooSmall: 'Памер меншы за {0}',
  tooLarge: 'Памер большы за {0}',
  tooMany: { one: 'Больш за {0} файл', few: 'Больш за {0} файлы', many: 'Больш за {0} файлаў', other: 'Больш за {0} файлу' },
  upload: 'Не атрымалася запампаваць',
  remove: 'Не атрымалася выдаліць',
  previewFile: 'Папярэдні прагляд: {0}',
  downloadFile: 'Спампаваць: {0}',
  rejected: 'Файл адхілены',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Подпіс, пуста',
  signed: 'Подпіс, падпісана',
  typeMode: 'Увесьці імя',
  typeLabel: 'Імя',
  clear: 'Ачысьціць',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Колер',
  dialog: 'Выбар колеру',
  area: 'Насычанасьць і яркасьць',
  colors: 'Колеры',
  recentColors: 'Нядаўнія колеры',
  noColor: 'Бяз колеру',
  apply: 'Ужыць',
  cancel: 'Скасаваць',
  current: 'Цяперашні',
  previous: 'Папярэдні',
  clear: 'Ачысьціць',
  hex: 'Hex',
  switchToSwatches: 'Паказаць узоры колераў',
  switchToArea: 'Паказаць поле выбару колеру',
  saturation: 'Насычанасьць',
  brightness: 'Яркасьць',
  hue: 'Адценьне',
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
  saturation: 'Насычанасьць',
  brightness: 'Яркасьць',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Адценьне',
  alpha: 'Альфа-канал',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Ачысьціць',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Бяз колеру',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Колеры',
  noColor: 'Бяз колеру',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Пераўтварэньне маўленьня ў тэкст',
  start: 'Пачаць слухаць',
  stop: 'Спыніць слуханьне',
  unsupported: 'Гэты браўзэр не падтрымлівае распазнаваньня маўленьня',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Даслаць',
});
