// Nepali text of the @salmonui/inputs families. The `validation*` keys of
// every field are the `validation` family (./core.ts).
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
  [45, 'सुन्तला'],
  [70, 'पहेँलो'],
  [100, 'पहेँलो-हरियो'],
  [155, 'हरियो'],
  [190, 'आकाशे'],
  [250, 'निलो'],
  [285, 'बैजनी'],
  [330, 'म्याजेन्टा'],
  [345, 'गुलाबी'],
  [361, 'रातो'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'रातो';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'पारदर्शी';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'धेरै गाढा ' : l < 38 ? 'गाढा ' : l > 85 ? 'धेरै हल्का ' : l > 65 ? 'हल्का ' : '';
  let name: string;
  if (l < 6) name = 'कालो';
  else if (l > 97) name = 'सेतो';
  else if (s < 10) name = `${lightness}खरानी`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'सुन्तला' || hue === 'रातो') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'फिक्का ' : s > 85 ? 'चम्किलो ' : ''}${brown ? 'खैरो' : hue}`;
  }
  return color.alpha < 1 ? `${name}, अपारदर्शिता ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'खाली गर्नुहोस्',
  showPassword: 'पासवर्ड देखाउनुहोस्',
  search: 'खोज्नुहोस्',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'खाली गर्नुहोस्',
  incomplete: 'कृपया पूरा मान प्रविष्ट गर्नुहोस्।',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'बढाउनुहोस्',
  decrement: 'घटाउनुहोस्',
  clear: 'खाली गर्नुहोस्',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'सबै {0} वर्ण प्रविष्ट गर्नुहोस्',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'ताराहरू: {0} / {1}',
  clear: 'मूल्याङ्कन हटाउनुहोस्',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'न्यूनतम',
  end: 'अधिकतम',
  thumb: 'मान {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'फाइलहरू छान्नुहोस् वा तानेर यहाँ ल्याउनुहोस्',
  uploadAll: 'अपलोड गर्नुहोस्',
  clearAll: 'खाली गर्नुहोस्',
  removeFile: 'हटाउनुहोस्: {0}',
  cancelFile: 'रद्द गर्नुहोस्: {0}',
  retryFile: 'फेरि प्रयास गर्नुहोस्: {0}',
  filesAdded: '{0} फाइल थपियो',
  preparing: 'प्रक्रिया हुँदै छ',
  queued: 'तयार',
  uploading: 'अपलोड हुँदै छ',
  uploaded: 'अपलोड भयो',
  error: 'अपलोड गर्न सकिएन',
  canceled: 'रद्द गरियो',
  type: 'यस प्रकारको फाइललाई अनुमति छैन',
  tooSmall: 'फाइल धेरै सानो छ, न्यूनतम आकार: {0}',
  tooLarge: 'फाइल धेरै ठुलो छ, अधिकतम आकार: {0}',
  tooMany: 'फाइलहरू धेरै भए, अधिकतम सङ्ख्या: {0}',
  upload: 'अपलोड गर्न सकिएन',
  remove: 'हटाउन सकिएन',
  previewFile: 'पूर्वावलोकन गर्नुहोस्: {0}',
  downloadFile: 'डाउनलोड गर्नुहोस्: {0}',
  rejected: 'फाइल अस्वीकार गरियो',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'हस्ताक्षर, खाली',
  signed: 'हस्ताक्षर, हस्ताक्षर गरिएको',
  typeMode: 'आफ्नो नाम टाइप गर्नुहोस्',
  typeLabel: 'नाम',
  clear: 'खाली गर्नुहोस्',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'रङ',
  dialog: 'रङ चयनकर्ता',
  area: 'रङको गाढापन र चमक',
  colors: 'रङहरू',
  recentColors: 'हालै प्रयोग गरिएका रङहरू',
  noColor: 'रङ छैन',
  apply: 'लागू गर्नुहोस्',
  cancel: 'रद्द गर्नुहोस्',
  current: 'हालको',
  previous: 'अघिल्लो',
  clear: 'खाली गर्नुहोस्',
  hex: 'हेक्स',
  switchToSwatches: 'रङका नमुनाहरू देखाउनुहोस्',
  switchToArea: 'रङ क्षेत्र देखाउनुहोस्',
  saturation: 'रङको गाढापन',
  brightness: 'चमक',
  hue: 'वर्ण आभा',
  alpha: 'अपारदर्शिता',
  format: 'रङ ढाँचा',
  solid: 'एकल रङ',
  gradient: 'ग्रेडिएन्ट',
  stop: 'रङ स्टप {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'रङ',
  saturation: 'रङको गाढापन',
  brightness: 'चमक',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'वर्ण आभा',
  alpha: 'अपारदर्शिता',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'खाली गर्नुहोस्',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'रङ छैन',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'रङहरू',
  noColor: 'रङ छैन',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'बोलीलाई पाठमा बदल्ने सुविधा',
  start: 'सुन्न सुरु गर्नुहोस्',
  stop: 'सुन्न रोक्नुहोस्',
  unsupported: 'यस ब्राउजरमा बोली पहिचान सुविधा उपलब्ध छैन',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'पेस गर्नुहोस्',
});
