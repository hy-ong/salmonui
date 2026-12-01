// Tajik (Cyrillic) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const RED = 'сурх';
const ORANGE = 'норинҷӣ';

const HUES: readonly (readonly [number, string])[] = [
  [15, RED],
  [45, ORANGE],
  [70, 'зард'],
  [100, 'сабзи зардтоб'],
  [155, 'сабз'],
  [190, 'фирӯзаранг'],
  [250, 'кабуд'],
  [285, 'бунафш'],
  [330, 'арғувонӣ'],
  [345, 'гулобӣ'],
  [361, RED],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? RED;

// Tajik puts adjectives after the noun, joined by the ezafe -и (ӣ + и is written ии).
const ezafe = (word: string): string => (word.endsWith('ӣ') ? `${word.slice(0, -1)}ии` : `${word}и`);

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'шаффоф';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'хеле тира' : l < 38 ? 'тира' : l > 85 ? 'хеле равшан' : l > 65 ? 'равшан' : '';
  let words: string[];
  if (l < 6) words = ['сиёҳ'];
  else if (l > 97) words = ['сафед'];
  else if (s < 10) words = ['хокистарӣ', lightness];
  else {
    const hue = hueName(color.hue);
    const brown = (hue === ORANGE || hue === RED) && l < 38 && s < 85;
    words = [brown ? 'қаҳваранг' : hue, s < 35 ? 'хокистартоб' : s > 85 ? 'тобон' : '', lightness];
  }
  const name = words.filter(Boolean).reduce((phrase, word) => `${ezafe(phrase)} ${word}`);
  return color.alpha < 1 ? `${name}, ношаффофӣ ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Тоза кардан',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Тоза кардан',
  incomplete: 'Қиматро пурра ворид кунед.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Зиёд кардан',
  decrement: 'Кам кардан',
  clear: 'Тоза кардан',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Ҳамаи {0} аломатро ворид кунед',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{0} аз {1} ситора',
  clear: 'Тоза кардани баҳо',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Ҳадди ақал',
  end: 'Ҳадди аксар',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Файлҳоро интихоб кунед ё ба ин ҷо кашед',
  uploadAll: 'Боргузорӣ кардан',
  clearAll: 'Тоза кардан',
  removeFile: 'Нест кардан: {0}',
  cancelFile: 'Бекор кардан: {0}',
  retryFile: 'Аз нав кӯшиш кардан: {0}',
  filesAdded: 'Файлҳои иловашуда: {0}',
  queued: 'Омода',
  uploading: 'Боргузорӣ',
  uploaded: 'Боргузорӣ шуд',
  error: 'Боргузорӣ ноком шуд',
  canceled: 'Бекор шуд',
  type: 'Навъи файл иҷозат дода намешавад',
  tooSmall: 'Хурдтар аз {0}',
  tooLarge: 'Калонтар аз {0}',
  tooMany: 'Зиёда аз {0} файл',
  upload: 'Боргузорӣ ноком шуд',
  remove: 'Нест кардан ноком шуд',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Имзо, холӣ',
  signed: 'Имзо, имзо шудааст',
  typeMode: 'Номи худро нависед',
  typeLabel: 'Ном',
  clear: 'Тоза кардан',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Ранг',
  dialog: 'Интихоби ранг',
  area: 'Сериранг ва равшанӣ',
  colors: 'Рангҳо',
  recentColors: 'Рангҳои охирин',
  noColor: 'Бе ранг',
  apply: 'Татбиқ кардан',
  cancel: 'Бекор кардан',
  current: 'Ҷорӣ',
  previous: 'Қаблӣ',
  clear: 'Тоза кардан',
  hex: 'HEX',
  switchToSwatches: 'Нишон додани намунаҳо',
  switchToArea: 'Нишон додани майдони ранг',
  saturation: 'Сериранг',
  brightness: 'Равшанӣ',
  hue: 'Тобиши ранг',
  alpha: 'Шаффофӣ',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Ранг',
  saturation: 'Сериранг',
  brightness: 'Равшанӣ',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Тобиши ранг',
  alpha: 'Шаффофӣ',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Тоза кардан',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Бе ранг',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Рангҳо',
  noColor: 'Бе ранг',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Нутқ ба матн',
  start: 'Оғози шунидан',
  stop: 'Қатъи шунидан',
  unsupported: 'Дар ин браузер шинохти нутқ дастгирӣ намешавад',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Фиристодан',
});
