// Kazakh (Cyrillic script) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read. */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'қызыл'],
  [45, 'қызғылт сары'],
  [70, 'сары'],
  [100, 'сарғыш жасыл'],
  [155, 'жасыл'],
  [190, 'көгілдір'],
  [250, 'көк'],
  [285, 'күлгін'],
  [330, 'қызыл күлгін'],
  [345, 'қызғылт'],
  [361, 'қызыл'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'қызыл';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'мөлдір';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'өте қою ' : l < 38 ? 'қою ' : l > 85 ? 'өте ашық ' : l > 65 ? 'ашық ' : '';
  let name: string;
  if (l < 6) name = 'қара';
  else if (l > 97) name = 'ақ';
  else if (s < 10) name = `${lightness}сұр`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'қызғылт сары' || hue === 'қызыл') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'сұрғылт ' : s > 85 ? 'жарқын ' : ''}${brown ? 'қоңыр' : hue}`;
  }
  return color.alpha < 1 ? `${name}, мөлдірсіздігі ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Тазалау',
  showPassword: 'Құпиясөзді көрсету',
  search: 'Іздеу',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Тазалау',
  incomplete: 'Мәнді толық енгізіңіз.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Арттыру',
  decrement: 'Азайту',
  clear: 'Тазалау',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Барлық таңбаны енгізіңіз (барлығы {0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{1} жұлдыздың {0} жұлдызы',
  clear: 'Бағаны тазалау',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Минимум',
  end: 'Максимум',
  thumb: '{0}-мән',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Файлдарды таңдаңыз немесе осы жерге сүйреңіз',
  uploadAll: 'Жүктеп салу',
  clearAll: 'Тазалау',
  removeFile: 'Алып тастау: {0}',
  cancelFile: 'Бас тарту: {0}',
  retryFile: 'Қайталап көру: {0}',
  filesAdded: '{0} файл қосылды',
  preparing: 'Өңделуде',
  queued: 'Дайын',
  uploading: 'Жүктеп салынуда',
  uploaded: 'Жүктеп салынды',
  error: 'Жүктеп салу мүмкін болмады',
  canceled: 'Бас тартылды',
  type: 'Файлдың бұл түріне рұқсат жоқ',
  tooSmall: 'Файл тым кішкентай (ең кіші өлшемі: {0})',
  tooLarge: 'Файл тым үлкен (ең үлкен өлшемі: {0})',
  tooMany: 'Файлдар тым көп (ең көбі: {0})',
  upload: 'Жүктеп салу мүмкін болмады',
  remove: 'Алып тастау мүмкін болмады',
  previewFile: 'Алдын ала қарау: {0}',
  downloadFile: 'Жүктеп алу: {0}',
  rejected: 'Файл қабылданбады',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Қолтаңба, бос',
  signed: 'Қолтаңба, қол қойылған',
  typeMode: 'Атыңызды теріңіз',
  typeLabel: 'Аты',
  clear: 'Тазалау',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Түс',
  dialog: 'Түс таңдағыш',
  area: 'Қанықтық және жарықтық',
  colors: 'Түстер',
  recentColors: 'Соңғы қолданылған түстер',
  noColor: 'Түссіз',
  apply: 'Қолдану',
  cancel: 'Бас тарту',
  current: 'Ағымдағы',
  previous: 'Алдыңғы',
  clear: 'Тазалау',
  hex: 'Hex',
  switchToSwatches: 'Түс үлгілерін көрсету',
  switchToArea: 'Түс аймағын көрсету',
  saturation: 'Қанықтық',
  brightness: 'Жарықтық',
  hue: 'Реңк',
  alpha: 'Альфа',
  format: 'Түс пішімі',
  solid: 'Біртүсті',
  gradient: 'Градиент',
  stop: '{0}-түс нүктесі',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Түс',
  saturation: 'Қанықтық',
  brightness: 'Жарықтық',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Реңк',
  alpha: 'Альфа',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Тазалау',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Түссіз',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Түстер',
  noColor: 'Түссіз',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Сөйлеуді мәтінге айналдыру',
  start: 'Тыңдауды бастау',
  stop: 'Тыңдауды тоқтату',
  unsupported: 'Бұл браузерде сөйлеуді тану мүмкіндігі жоқ',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Жіберу',
});
