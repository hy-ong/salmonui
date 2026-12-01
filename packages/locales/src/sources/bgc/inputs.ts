// Haryanvi text of the @salmonui/inputs families.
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
  [70, 'पीळा'],
  [100, 'पीळा-हरा'],
  [155, 'हरा'],
  [190, 'आसमानी'],
  [250, 'नीळा'],
  [285, 'जामणी'],
  [330, 'मजेंटा'],
  [345, 'गुलाबी'],
  [361, 'लाल'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'लाल';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'पारदर्शी';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'घणा गहरा ' : l < 38 ? 'गहरा ' : l > 85 ? 'घणा हल्का ' : l > 65 ? 'हल्का ' : '';
  let name: string;
  if (l < 6) name = 'काळा';
  else if (l > 97) name = 'धौळा';
  else if (s < 10) name = `${lightness}सलेटी`;
  else {
    const hue = hueName(color.hue);
    // Hue ranges below 45 and from 345 are orange and red.
    const brown = (color.hue < 45 || color.hue >= 345) && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'सलेटी झलक आळा ' : s > 85 ? 'चटक ' : ''}${brown ? 'भूरा' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% अपारदर्शी` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'साफ करो',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'साफ करो',
  incomplete: 'मान पूरा भरो।',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'बधाओ',
  decrement: 'घटाओ',
  clear: 'साफ करो',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { other: 'सारे {0} अक्षर भरो' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { other: '{1} म्ह तै {0} तारे' },
  clear: 'रेटिंग साफ करो',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'न्यूनतम',
  end: 'अधिकतम',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'फाइल टोहो या आड़ै छोड़ो',
  uploadAll: 'अपलोड करो',
  clearAll: 'साफ करो',
  removeFile: 'हटाओ: {0}',
  cancelFile: 'रद्द करो: {0}',
  retryFile: 'फेर कोसिस करो: {0}',
  filesAdded: { other: '{0} फाइल जुड़गी' },
  queued: 'त्यार',
  uploading: 'अपलोड हो रह्या सै',
  uploaded: 'अपलोड होग्या',
  error: 'अपलोड कोनी हो सक्या',
  canceled: 'रद्द होग्या',
  type: 'इस किस्म की फाइल की इजाजत कोनी',
  tooSmall: '{0} तै छोट्टा',
  tooLarge: '{0} तै बड्डा',
  tooMany: { other: '{0} फाइलां तै घणी' },
  upload: 'अपलोड कोनी हो सक्या',
  remove: 'हटाया कोनी जा सक्या',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'दसखत, खाली',
  signed: 'दसखत, हो लिए',
  typeMode: 'अपणा नाम लिखो',
  typeLabel: 'नाम',
  clear: 'साफ करो',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'रंग',
  dialog: 'रंग चुणण आळा',
  area: 'संतृप्ति अर चमक',
  colors: 'रंग',
  recentColors: 'हाल के रंग',
  noColor: 'कोए रंग ना',
  apply: 'लागू करो',
  cancel: 'रद्द करो',
  current: 'इब का',
  previous: 'पहल्यां का',
  clear: 'साफ करो',
  hex: 'Hex',
  switchToSwatches: 'रंगां के नमूने दिखाओ',
  switchToArea: 'रंग का खेत्तर दिखाओ',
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
  clear: 'साफ करो',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'कोए रंग ना',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'रंग',
  noColor: 'कोए रंग ना',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'बोली तै टेक्स्ट',
  start: 'सुणणा सुरू करो',
  stop: 'सुणणा बंद करो',
  unsupported: 'इस ब्राउजर म्ह बोली पिछाणण की सुविधा कोनी',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'जमा करो',
});
