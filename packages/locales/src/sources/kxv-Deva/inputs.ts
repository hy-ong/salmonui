// Kuvi (Devanagari script) text of the @salmonui/inputs families.
// Transcribed word by word from the Latin-script kxv pack.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read. */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'नालि'],
  [45, 'कमला'],
  [70, 'हलदिआ'],
  [100, 'हलदिआ सबुजा'],
  [155, 'सबुजा'],
  [190, 'आकासी'],
  [250, 'निला'],
  [285, 'बैगनि'],
  [330, 'गाढ़ा गोलापि'],
  [345, 'गोलापि'],
  [361, 'नालि'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'नालि';

// The color first, then its saturation and lightness after commas.
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'स्वछा';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ', बहुत गाढ़ा' : l < 38 ? ', गाढ़ा' : l > 85 ? ', बहुत हल्का' : l > 65 ? ', हल्का' : '';
  let name: string;
  if (l < 6) name = 'कला';
  else if (l > 97) name = 'धला';
  else if (s < 10) name = `धूसर${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'कमला' || hue === 'नालि') && l < 38 && s < 85;
    name = `${brown ? 'बादामि' : hue}${s < 35 ? ', धूसर छाया' : s > 85 ? ', उज्ज्वल' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, अस्वछता ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'सफा किमु',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'सफा किमु',
  incomplete: 'दयाकरि पूर्ना मुल्या लेखा किमु.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'बढ़ा किमु',
  decrement: 'कमा किमु',
  clear: 'सफा किमु',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'सबु {0} अख्यर लेखा किमु',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'तारा: {0} / {1}',
  clear: 'मुल्यायन सफा किमु',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'न्युंतम',
  end: 'अधिकतम',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'फाइल खोजा किमु आआतेँ टान किमु',
  uploadAll: 'अप्लोड किमु',
  clearAll: 'सफा किमु',
  removeFile: 'काढ़ा किमु: {0}',
  cancelFile: 'बातिल किमु: {0}',
  retryFile: 'पुनर चेस्टा किमु: {0}',
  filesAdded: 'फाइल जोड़ा सेसा: {0}',
  queued: 'तिआरि',
  uploading: 'अप्लोड चालु',
  uploaded: 'अप्लोड सेसा',
  error: 'अप्लोड फेल',
  canceled: 'बातिल सेसा',
  type: 'फाइल प्रकार अनुमति नाइ',
  tooSmall: 'अधिक साना: {0} न्युंतम',
  tooLarge: 'अधिक बड़ा: {0} अधिकतम',
  tooMany: 'अधिक फाइल: {0} अधिकतम',
  upload: 'अप्लोड फेल',
  remove: 'काढ़ा फेल',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'दस्तखत, खालि',
  signed: 'दस्तखत, सेसा',
  typeMode: 'नाम लेखा किमु',
  typeLabel: 'नाम',
  clear: 'सफा किमु',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'रंग',
  dialog: 'रंग बाछा',
  area: 'रंग गाढ़ता ऑड़े उज्ज्वल्ता',
  colors: 'रंग',
  recentColors: 'नुआ ब्यबहार रंग',
  noColor: 'रंग नाइ',
  apply: 'लागु किमु',
  cancel: 'बातिल किमु',
  current: 'बर्तमान',
  previous: 'पुर्बा',
  clear: 'सफा किमु',
  hex: 'हेक्स',
  switchToSwatches: 'रंग नमुना देखा किमु',
  switchToArea: 'रंग क्षेत्रा देखा किमु',
  saturation: 'रंग गाढ़ता',
  brightness: 'उज्ज्वल्ता',
  hue: 'रंग छाया',
  alpha: 'अल्फा',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'रंग',
  saturation: 'रंग गाढ़ता',
  brightness: 'उज्ज्वल्ता',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'रंग छाया',
  alpha: 'अल्फा',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'सफा किमु',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'रंग नाइ',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'रंग',
  noColor: 'रंग नाइ',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'कथा लेखा',
  start: 'सुना आरंभा किमु',
  stop: 'सुना बंद किमु',
  unsupported: 'ई ब्राउजर: कथा चिंहा उपलब्धा नाइ',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'जमा किमु',
});
