// Hindi text of the @salmonui/inputs families.

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description, in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'लाल'],
  [45, 'नारंगी'],
  [70, 'पीला'],
  [100, 'पीला-हरा'],
  [155, 'हरा'],
  [190, 'सियान'],
  [250, 'नीला'],
  [285, 'बैंगनी'],
  [330, 'मैजेंटा'],
  [345, 'गुलाबी'],
  [361, 'लाल'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'लाल';

/** The adjectives agree with the masculine noun "रंग" (color). */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'पारदर्शी';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'बहुत गहरा ' : l < 38 ? 'गहरा ' : l > 85 ? 'बहुत हल्का ' : l > 65 ? 'हल्का ' : '';
  let name: string;
  if (l < 6) name = 'काला';
  else if (l > 97) name = 'सफ़ेद';
  else if (s < 10) name = `${lightness}स्लेटी`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'नारंगी' || hue === 'लाल') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'स्लेटी आभा वाला ' : s > 85 ? 'चटक ' : ''}${brown ? 'भूरा' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% अपारदर्शी` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'साफ़ करें',
  showPassword: 'पासवर्ड दिखाएं',
  search: 'खोजें',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'साफ़ करें',
  incomplete: 'पूरा मान दर्ज करें।',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'बढ़ाएँ',
  decrement: 'घटाएँ',
  clear: 'साफ़ करें',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: '{0} वर्ण दर्ज करें', other: 'सभी {0} वर्ण दर्ज करें' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{1} में से {0} स्टार',
  clear: 'रेटिंग हटाएँ',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'न्यूनतम',
  end: 'अधिकतम',
  thumb: 'मान {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'फ़ाइलें चुनें या यहाँ छोड़ें',
  uploadAll: 'अपलोड करें',
  clearAll: 'साफ़ करें',
  removeFile: 'हटाएँ: {0}',
  cancelFile: 'रद्द करें: {0}',
  retryFile: 'फिर कोशिश करें: {0}',
  filesAdded: { one: '{0} फ़ाइल जोड़ी गई', other: '{0} फ़ाइलें जोड़ी गईं' },
  preparing: 'प्रोसेस हो रहा है',
  queued: 'तैयार',
  uploading: 'अपलोड हो रही है',
  uploaded: 'अपलोड हो गई',
  error: 'अपलोड विफल',
  canceled: 'रद्द की गई',
  type: 'इस प्रकार की फ़ाइल की अनुमति नहीं है',
  tooSmall: '{0} से छोटी',
  tooLarge: '{0} से बड़ी',
  tooMany: { one: '{0} से ज़्यादा फ़ाइल', other: '{0} से ज़्यादा फ़ाइलें' },
  upload: 'अपलोड विफल',
  remove: 'हटाना विफल',
  previewFile: 'पूर्वावलोकन करें: {0}',
  downloadFile: 'डाउनलोड करें: {0}',
  rejected: 'फ़ाइल अस्वीकार की गई',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'हस्ताक्षर, खाली',
  signed: 'हस्ताक्षर, किया गया',
  typeMode: 'अपना नाम टाइप करें',
  typeLabel: 'नाम',
  clear: 'साफ़ करें',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'रंग',
  dialog: 'रंग चयनकर्ता',
  area: 'सैचुरेशन और चमक',
  colors: 'रंग',
  recentColors: 'हाल में इस्तेमाल किए गए रंग',
  noColor: 'कोई रंग नहीं',
  apply: 'लागू करें',
  cancel: 'रद्द करें',
  current: 'मौजूदा',
  previous: 'पिछला',
  clear: 'साफ़ करें',
  hex: 'हेक्स',
  switchToSwatches: 'रंगों के नमूने दिखाएँ',
  switchToArea: 'रंग क्षेत्र दिखाएँ',
  saturation: 'सैचुरेशन',
  brightness: 'चमक',
  hue: 'ह्यू',
  alpha: 'अल्फ़ा',
  format: 'रंग फ़ॉर्मैट',
  solid: 'एकल रंग',
  gradient: 'ग्रेडिएंट',
  stop: 'रंग स्टॉप {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'रंग',
  saturation: 'सैचुरेशन',
  brightness: 'चमक',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'ह्यू',
  alpha: 'अल्फ़ा',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'साफ़ करें',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'कोई रंग नहीं',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'रंग',
  noColor: 'कोई रंग नहीं',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'बोली से टेक्स्ट',
  start: 'सुनना शुरू करें',
  stop: 'सुनना बंद करें',
  unsupported: 'इस ब्राउज़र में बोली पहचानने की सुविधा उपलब्ध नहीं है',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'सबमिट करें',
});
