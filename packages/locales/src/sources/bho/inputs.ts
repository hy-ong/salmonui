// Bhojpuri text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read. */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'लाल'],
  [45, 'नारंगी'],
  [70, 'पीयर'],
  [100, 'पीयर-हरियर'],
  [155, 'हरियर'],
  [190, 'आसमानी'],
  [250, 'नीला'],
  [285, 'बैंगनी'],
  [330, 'मजेंटा'],
  [345, 'गुलाबी'],
  [361, 'लाल'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'लाल';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'पारदर्शी';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'बहुत गाढ़ ' : l < 38 ? 'गाढ़ ' : l > 85 ? 'बहुत हलुक ' : l > 65 ? 'हलुक ' : '';
  let name: string;
  if (l < 6) name = 'करिया';
  else if (l > 97) name = 'उज्जर';
  else if (s < 10) name = `${lightness}सलेटी`;
  else {
    const hue = hueName(color.hue);
    // Hue ranges below 45 and from 345 are orange and red.
    const brown = (color.hue < 45 || color.hue >= 345) && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'सलेटी झलक वाला ' : s > 85 ? 'चटक ' : ''}${brown ? 'भूरा' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% अपारदर्शी` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'साफ करीं',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'साफ करीं',
  incomplete: 'कृपया मान पूरा करीं।',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'बढ़ाईं',
  decrement: 'घटाईं',
  clear: 'साफ करीं',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'सभ {0} अक्षर डालीं', other: 'सभ {0} अक्षर डालीं' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{1} में से {0} तारा', other: '{1} में से {0} तारा' },
  clear: 'रेटिंग साफ करीं',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'न्यूनतम',
  end: 'अधिकतम',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'फाइल खोजीं भा इहाँ छोड़ीं',
  uploadAll: 'अपलोड करीं',
  clearAll: 'साफ करीं',
  removeFile: 'हटाईं: {0}',
  cancelFile: 'रद्द करीं: {0}',
  retryFile: 'फेर से कोसिस करीं: {0}',
  filesAdded: { one: '{0} गो फाइल जुड़ल', other: '{0} गो फाइल जुड़ल' },
  queued: 'तइयार',
  uploading: 'अपलोड हो रहल बा',
  uploaded: 'अपलोड हो गइल',
  error: 'अपलोड ना हो पावल',
  canceled: 'रद्द भइल',
  type: 'एह किसिम के फाइल के इजाजत नइखे',
  tooSmall: '{0} से छोट',
  tooLarge: '{0} से बड़',
  tooMany: { one: '{0} गो फाइल से बेसी', other: '{0} गो फाइल से बेसी' },
  upload: 'अपलोड ना हो पावल',
  remove: 'हटावल ना जा सकल',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'दस्तखत, खाली',
  signed: 'दस्तखत, हो गइल',
  typeMode: 'आपन नाम लिखीं',
  typeLabel: 'नाम',
  clear: 'साफ करीं',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'रंग',
  dialog: 'रंग चुने वाला',
  area: 'संतृप्ति आ चमक',
  colors: 'रंग',
  recentColors: 'हाल के रंग',
  noColor: 'कवनो रंग ना',
  apply: 'लागू करीं',
  cancel: 'रद्द करीं',
  current: 'अभी के',
  previous: 'पहिले के',
  clear: 'साफ करीं',
  hex: 'Hex',
  switchToSwatches: 'रंग के नमूना देखाईं',
  switchToArea: 'रंग के क्षेत्र देखाईं',
  saturation: 'संतृप्ति',
  brightness: 'चमक',
  hue: 'रंगत',
  alpha: 'अल्फा',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'रंग',
  saturation: 'संतृप्ति',
  brightness: 'चमक',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'रंगत',
  alpha: 'अल्फा',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'साफ करीं',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'कवनो रंग ना',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'रंग',
  noColor: 'कवनो रंग ना',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'बोली से पाठ',
  start: 'सुनल सुरु करीं',
  stop: 'सुनल बंद करीं',
  unsupported: 'एह ब्राउजर में बोली पहचाने के सुविधा नइखे',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'जमा करीं',
});
