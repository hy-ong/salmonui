// Dogri text of the @salmonui/inputs families.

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
  [45, 'संतरी'],
  [70, 'पीला'],
  [100, 'पीला-हरा'],
  [155, 'हरा'],
  [190, 'आसमानी'],
  [250, 'नीला'],
  [285, 'जामनी'],
  [330, 'मैजेंटा'],
  [345, 'गलाबी'],
  [361, 'लाल'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'लाल';

/** Every name is masculine, so the adjectives before it keep one form. */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'पारदर्शी';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'बड़ा गूढ़ा ' : l < 38 ? 'गूढ़ा ' : l > 85 ? 'बड़ा हल्का ' : l > 65 ? 'हल्का ' : '';
  let name: string;
  if (l < 6) name = 'काला';
  else if (l > 97) name = 'चिट्टा';
  else if (s < 10) name = `${lightness}स्लेटी`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'संतरी' || hue === 'लाल') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'फिक्का ' : s > 85 ? 'चटकीला ' : ''}${brown ? 'भूरा' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% अपारदर्शी` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'साफ करो',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'साफ करो',
  incomplete: 'किरपा करियै मुल्ल पूरा करो।',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'बधाओ',
  decrement: 'घटाओ',
  clear: 'साफ करो',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'सारे {0} अक्खर दर्ज करो',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'तारे: {0} / {1}',
  clear: 'रेटिंग साफ करो',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'घट्टोघट्ट',
  end: 'बद्धोबद्ध',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'फाइलां चुनो जां इत्थें छोड़ो',
  uploadAll: 'अपलोड करो',
  clearAll: 'साफ करो',
  removeFile: 'हटाओ: {0}',
  cancelFile: 'रद्द करो: {0}',
  retryFile: 'फ्ही कोशश करो: {0}',
  filesAdded: { one: '{0} फाइल जोड़ी गेई', other: '{0} फाइलां जोड़ियां गेइयां' },
  queued: 'तैयार',
  uploading: 'अपलोड होआ करदा ऐ',
  uploaded: 'अपलोड होई गेआ',
  error: 'अपलोड नाकाम',
  canceled: 'रद्द कीता गेआ',
  type: 'इस किस्म दी फाइल दी इजाजत नेईं',
  tooSmall: '{0} शा निक्की',
  tooLarge: '{0} शा बड्डी',
  tooMany: { one: '{0} शा बद्ध फाइलां', other: '{0} शा बद्ध फाइलां' },
  upload: 'अपलोड नाकाम',
  remove: 'हटाना नाकाम',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'दस्तखत, खाल्ली',
  signed: 'दस्तखत, कीते दे',
  typeMode: 'अपना नांऽ लिखो',
  typeLabel: 'नांऽ',
  clear: 'साफ करो',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'रंग',
  dialog: 'रंग चुनने आह्ला',
  area: 'संतृप्ति ते चमक',
  colors: 'रंग',
  recentColors: 'हाल दे रंग',
  noColor: 'कोई रंग नेईं',
  apply: 'लागू करो',
  cancel: 'रद्द करो',
  current: 'मजूदा',
  previous: 'पिछला',
  clear: 'साफ करो',
  hex: 'Hex',
  switchToSwatches: 'रंगें दे नमूने दस्सो',
  switchToArea: 'रंग खेत्तर दस्सो',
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
  noColor: 'कोई रंग नेईं',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'रंग',
  noColor: 'कोई रंग नेईं',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'बोली थमां पाठ',
  start: 'सुनना शुरू करो',
  stop: 'सुनना बंद करो',
  unsupported: 'इस ब्राउज़र च बोली पछानने दी सुविधा नेईं ऐ',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'जमा करो',
});
