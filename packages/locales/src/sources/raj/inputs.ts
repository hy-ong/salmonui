// Rajasthani text of the @salmonui/inputs families (Devanagari, Marwari-based
// standard). Rajasthani has no plural forms in CLDR, so counted nouns are
// worded to stay the same.

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description, in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'रातो'],
  [45, 'नारंगी'],
  [70, 'पीळो'],
  [100, 'पीळो-हरियो'],
  [155, 'हरियो'],
  [190, 'आसमानी'],
  [250, 'नीलो'],
  [285, 'बैंगणी'],
  [330, 'गुलाबी-बैंगणी'],
  [345, 'गुलाबी'],
  [361, 'रातो'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'रातो';

/** A Rajasthani description of a color for `aria-valuetext` and swatch names: lightness, saturation, then the hue. */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'पारदर्सी';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'घणो गैरो ' : l < 38 ? 'गैरो ' : l > 85 ? 'घणो हळको ' : l > 65 ? 'हळको ' : '';
  let name: string;
  if (l < 6) name = 'काळो';
  else if (l > 97) name = 'धोळो';
  else if (s < 10) name = `${lightness}स्लेटी`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'नारंगी' || hue === 'रातो') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'मटमैलो ' : s > 85 ? 'चटक ' : ''}${brown ? 'भूरो' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% अपारदर्सी` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'साफ करो',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'साफ करो',
  incomplete: 'मान पूरो भरो।',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'बधावो',
  decrement: 'घटावो',
  clear: 'साफ करो',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { other: 'सगळा {0} आखर भरो' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { other: 'तारा: {1} मांय सूं {0}' },
  clear: 'रेटिंग साफ करो',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'सै सूं कम',
  end: 'सै सूं बेसी',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'फाइलां ब्राउज़ करो या अठै छोडो',
  uploadAll: 'अपलोड करो',
  clearAll: 'साफ करो',
  removeFile: 'हटावो: {0}',
  cancelFile: 'रद्द करो: {0}',
  retryFile: 'फेरूं कोसिस करो: {0}',
  filesAdded: { other: 'फाइलां जुड़ी: {0}' },
  queued: 'त्यार',
  uploading: 'अपलोड हो रही है',
  uploaded: 'अपलोड हुई',
  error: 'अपलोड कोनी हुई',
  canceled: 'रद्द हुई',
  type: 'इण प्रकार री फाइल री इजाजत कोनी',
  tooSmall: '{0} सूं छोटी',
  tooLarge: '{0} सूं बडी',
  tooMany: { other: '{0} सूं बेसी फाइलां' },
  upload: 'अपलोड कोनी हुई',
  remove: 'हटाई कोनी जा सकी',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'दसखत, खाली',
  signed: 'दसखत, करियोड़ा',
  typeMode: 'आपरो नांव लिखो',
  typeLabel: 'नांव',
  clear: 'साफ करो',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'रंग',
  dialog: 'रंग चुणणियो',
  area: 'रंग री गाढ अर चमक',
  colors: 'रंग',
  recentColors: 'हाल रा रंग',
  noColor: 'कोई रंग कोनी',
  apply: 'लागू करो',
  cancel: 'रद्द करो',
  current: 'अबार रो',
  previous: 'पैलां रो',
  clear: 'साफ करो',
  hex: 'Hex',
  switchToSwatches: 'रंग रा नमूना दिखावो',
  switchToArea: 'रंग रो खेतर दिखावो',
  saturation: 'रंग री गाढ',
  brightness: 'चमक',
  hue: 'रंगत',
  alpha: 'अल्फा',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'रंग',
  saturation: 'रंग री गाढ',
  brightness: 'चमक',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'रंगत',
  alpha: 'अल्फा',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'साफ करो',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'कोई रंग कोनी',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'रंग',
  noColor: 'कोई रंग कोनी',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'बोली सूं लिखत',
  start: 'सुणणो सरू करो',
  stop: 'सुणणो बंद करो',
  unsupported: 'इण ब्राउज़र में बोली री पिछाण कोनी चालै',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'जमा करो',
});
