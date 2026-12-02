// Kangri text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read. */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'लाल'],
  [45, 'संतरी'],
  [70, 'पीला'],
  [100, 'पीला-हरा'],
  [155, 'हरा'],
  [190, 'असमानी'],
  [250, 'नीला'],
  [285, 'बैंगणी'],
  [330, 'मजेंटा'],
  [345, 'गुलाबी'],
  [361, 'लाल'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'लाल';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'आर-पार दिक्खणे वाळा';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'बड़ा गूढ़ा ' : l < 38 ? 'गूढ़ा ' : l > 85 ? 'बड़ा हलका ' : l > 65 ? 'हलका ' : '';
  let name: string;
  if (l < 6) name = 'काला';
  else if (l > 97) name = 'चिट्टा';
  else if (s < 10) name = `${lightness}सलेटी`;
  else {
    const hue = hueName(color.hue);
    // Hue ranges below 45 and from 345 are orange and red.
    const brown = (color.hue < 45 || color.hue >= 345) && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'सलेटी झलक वाळा ' : s > 85 ? 'चटक ' : ''}${brown ? 'भूरा' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% ठोस` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'साफ करा',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'साफ करा',
  incomplete: 'पूरा मुल्ल भरा।',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'बधाआ',
  decrement: 'घटाआ',
  clear: 'साफ करा',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { other: 'सारे अक्खर भरा ({0})' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { other: 'तारे: {0} / {1}' },
  clear: 'रेटिंग साफ करा',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'घट्टो-घट्ट',
  end: 'बद्धो-बद्ध',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'फाइलां टोळा या इत्थू छड्डा',
  uploadAll: 'अपलोड करा',
  clearAll: 'साफ करा',
  removeFile: 'हटा: {0}',
  cancelFile: 'रद्द करा: {0}',
  retryFile: 'फिरी कोसत करा: {0}',
  filesAdded: { other: 'फाइलां जुड़ियां: {0}' },
  queued: 'त्यार',
  uploading: 'अपलोड होआ दा',
  uploaded: 'अपलोड होई गेया',
  error: 'अपलोड नीं होई सकेया',
  canceled: 'रद्द होई गेया',
  type: 'इस किस्म दी फाइल दी इजाज़त नीं',
  tooSmall: 'बड़ी निक्की (घट्टो-घट्ट {0})',
  tooLarge: 'बड़ी बड्डी (बद्धो-बद्ध {0})',
  tooMany: { other: 'बड़ियां फाइलां (बद्धो-बद्ध {0})' },
  upload: 'अपलोड नीं होई सकेया',
  remove: 'हटाई नीं सकेया',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'दस्तखत, खाल्ली',
  signed: 'दस्तखत, कित्तेयो',
  typeMode: 'अपणा नां लिखा',
  typeLabel: 'नां',
  clear: 'साफ करा',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'रंग',
  dialog: 'रंग चुणने वाळा',
  area: 'रंग दी गूढ़ता कने चमक',
  colors: 'रंग',
  recentColors: 'हाले दे रंग',
  noColor: 'कोई रंग नीं',
  apply: 'लागू करा',
  cancel: 'रद्द करा',
  current: 'हुण दा',
  previous: 'पिछला',
  clear: 'साफ करा',
  hex: 'हेक्स',
  switchToSwatches: 'रंगां दे नमूने दखा',
  switchToArea: 'रंग दा खेतर दखा',
  saturation: 'रंग दी गूढ़ता',
  brightness: 'चमक',
  hue: 'रंग',
  alpha: 'अल्फा',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'रंग',
  saturation: 'रंग दी गूढ़ता',
  brightness: 'चमक',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'रंग',
  alpha: 'अल्फा',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'साफ करा',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'कोई रंग नीं',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'रंग',
  noColor: 'कोई रंग नीं',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'बोली ते लिखत',
  start: 'सुणना शुरू करा',
  stop: 'सुणना रोका',
  unsupported: 'इस ब्राउज़र च बोली पछैणने दी सुविधा नीं है',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'भेजा',
});
