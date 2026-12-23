// Kyrgyz text of the @salmonui/inputs families.

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'кызыл'],
  [45, 'кызгылт сары'],
  [70, 'сары'],
  [100, 'саргыч жашыл'],
  [155, 'жашыл'],
  [190, 'көгүлтүр'],
  [250, 'көк'],
  [285, 'кызгылт көк'],
  [330, 'фуксия'],
  [345, 'кызгылт'],
  [361, 'кызыл'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'кызыл';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'тунук';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'абдан кочкул ' : l < 38 ? 'кочкул ' : l > 85 ? 'абдан ачык ' : l > 65 ? 'ачык ' : '';
  let name: string;
  if (l < 6) name = 'кара';
  else if (l > 97) name = 'ак';
  else if (s < 10) name = `${lightness}боз`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'кызгылт сары' || hue === 'кызыл') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'бозомук ' : s > 85 ? 'каныккан ' : ''}${brown ? 'күрөң' : hue}`;
  }
  return color.alpha < 1 ? `${name}, тунук эместиги ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Тазалоо',
  showPassword: 'Сырсөздү көрсөтүү',
  search: 'Издөө',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Тазалоо',
  incomplete: 'Маанини толук киргизиңиз.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Көбөйтүү',
  decrement: 'Азайтуу',
  clear: 'Тазалоо',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Бардык символдорду киргизиңиз: {0}',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Жылдыздар: {0} / {1}',
  clear: 'Бааны тазалоо',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Минимум',
  end: 'Максимум',
  thumb: '{0}-маани',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Файлдарды тандаңыз же бул жерге сүйрөңүз',
  uploadAll: 'Жүктөп берүү',
  clearAll: 'Тазалоо',
  removeFile: 'Алып салуу: {0}',
  cancelFile: 'Жокко чыгаруу: {0}',
  retryFile: 'Кайталоо: {0}',
  filesAdded: '{0} файл кошулду',
  preparing: 'Иштетилүүдө',
  queued: 'Даяр',
  uploading: 'Жүктөлүп берилүүдө',
  uploaded: 'Жүктөлүп берилди',
  error: 'Жүктөлүп берилген жок',
  canceled: 'Жокко чыгарылды',
  type: 'Файлдын бул түрүнө уруксат жок',
  tooSmall: 'Файл өтө кичине, эң аз өлчөмү: {0}',
  tooLarge: 'Файл өтө чоң, эң көп өлчөмү: {0}',
  tooMany: 'Файлдар өтө көп, эң көп саны: {0}',
  upload: 'Жүктөлүп берилген жок',
  remove: 'Алып салынган жок',
  previewFile: 'Алдын ала көрүү: {0}',
  downloadFile: 'Жүктөп алуу: {0}',
  rejected: 'Файл кабыл алынган жок',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Кол тамга, бош',
  signed: 'Кол тамга, коюлган',
  typeMode: 'Атыңызды териңиз',
  typeLabel: 'Аты-жөнү',
  clear: 'Тазалоо',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Түс',
  dialog: 'Түс тандагыч',
  area: 'Каныккандыгы жана жарыктыгы',
  colors: 'Түстөр',
  recentColors: 'Акыркы колдонулган түстөр',
  noColor: 'Түссүз',
  apply: 'Колдонуу',
  cancel: 'Жокко чыгаруу',
  current: 'Учурдагы',
  previous: 'Мурунку',
  clear: 'Тазалоо',
  hex: 'HEX коду',
  switchToSwatches: 'Түс үлгүлөрүн көрсөтүү',
  switchToArea: 'Түс аймагын көрсөтүү',
  saturation: 'Каныккандыгы',
  brightness: 'Жарыктыгы',
  hue: 'Өңү',
  alpha: 'Альфа',
  format: 'Түс форматы',
  solid: 'Бир түстүү',
  gradient: 'Градиент',
  stop: '{0}-түс чекити',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Түс',
  saturation: 'Каныккандыгы',
  brightness: 'Жарыктыгы',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Өңү',
  alpha: 'Альфа',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Тазалоо',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Түссүз',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Түстөр',
  noColor: 'Түссүз',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Кепти текстке айландыруу',
  start: 'Угууну баштоо',
  stop: 'Угууну токтотуу',
  unsupported: 'Бул серепчиде кепти таануу колдоого алынбайт',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Тапшыруу',
});
