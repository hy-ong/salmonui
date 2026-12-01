// Maithili text of the @salmonui/inputs families. The `validation*` keys of
// every field are the `validation` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description in @salmonui/inputs (color.ts), in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'लाल'],
  [45, 'नारंगी'],
  [70, 'पीयर'],
  [100, 'पीयर-हरियर'],
  [155, 'हरियर'],
  [190, 'फिरोजी'],
  [250, 'नील'],
  [285, 'बैंगनी'],
  [330, 'मैजेंटा'],
  [345, 'गुलाबी'],
  [361, 'लाल'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'लाल';

/**
 * A Maithili description of a color ("बड्ड गाढ़ चटक हरियर"): the modifiers
 * come before the color. Not exported: every named export of this file is a
 * catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'पारदर्शी';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'बड्ड गाढ़ ' : l < 38 ? 'गाढ़ ' : l > 85 ? 'बड्ड हल्लुक ' : l > 65 ? 'हल्लुक ' : '';
  let name: string;
  if (l < 6) name = 'कारी';
  else if (l > 97) name = 'उज्जर';
  else if (s < 10) name = `${lightness}धूसर`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'नारंगी' || hue === 'लाल') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'धूसराह ' : s > 85 ? 'चटक ' : ''}${brown ? 'भूरा' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% अपारदर्शी` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'साफ करू',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'साफ करू',
  incomplete: 'मान पूरा भरू।',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'बढ़ाउ',
  decrement: 'घटाउ',
  clear: 'साफ करू',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'सभटा {0} अक्षर दर्ज करू',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{0}/{1} तारा',
  clear: 'रेटिंग साफ करू',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'न्यूनतम',
  end: 'अधिकतम',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'फाइल ब्राउज़ करू वा एतए छोड़ू',
  uploadAll: 'अपलोड करू',
  clearAll: 'साफ करू',
  removeFile: '{0} हटाउ',
  cancelFile: '{0} रद्द करू',
  retryFile: 'फेर प्रयास करू: {0}',
  filesAdded: '{0} फाइल जोड़ल गेल',
  queued: 'तैयार',
  uploading: 'अपलोड भऽ रहल अछि',
  uploaded: 'अपलोड भेल',
  error: 'अपलोड विफल भेल',
  canceled: 'रद्द भेल',
  type: 'एहि प्रकारक फाइलक अनुमति नहि अछि',
  tooSmall: 'न्यूनतम आकार: {0}',
  tooLarge: 'अधिकतम आकार: {0}',
  tooMany: 'अधिकतम फाइल संख्या: {0}',
  upload: 'अपलोड विफल भेल',
  remove: 'हटाएब विफल भेल',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'हस्ताक्षर, खाली',
  signed: 'हस्ताक्षर, कएल गेल',
  typeMode: 'अपन नाम टाइप करू',
  typeLabel: 'नाम',
  clear: 'साफ करू',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'रंग',
  dialog: 'रंग चयनकर्ता',
  area: 'संतृप्ति आ चमक',
  colors: 'रंग',
  recentColors: 'हालक रंग',
  noColor: 'कोनो रंग नहि',
  apply: 'लागू करू',
  cancel: 'रद्द करू',
  current: 'वर्तमान',
  previous: 'पछिला',
  clear: 'साफ करू',
  hex: 'हेक्स',
  switchToSwatches: 'रंग नमूना देखाउ',
  switchToArea: 'रंग क्षेत्र देखाउ',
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
  clear: 'साफ करू',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'कोनो रंग नहि',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'रंग',
  noColor: 'कोनो रंग नहि',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'बाजल बातसँ पाठ',
  start: 'सुनब आरम्भ करू',
  stop: 'सुनब रोकू',
  unsupported: 'एहि ब्राउज़रमे वाक् पहिचान समर्थित नहि अछि',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'जमा करू',
});
