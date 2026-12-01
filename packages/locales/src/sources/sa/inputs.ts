// Sanskrit text of the @salmonui/inputs families. The color names are
// compounds ending in the masculine nominative (implied वर्णः): lightness,
// saturation and hue stems join without agreement, e.g. गाढनीलः. No stem
// starts with a vowel, so the joints need no sandhi.

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description, in degrees, with the stem of the name.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'रक्त'],
  [45, 'नारङ्ग'],
  [70, 'पीत'],
  [100, 'पीतहरित'],
  [155, 'हरित'],
  [190, 'हरिन्नील'],
  [250, 'नील'],
  [285, 'जाम्बव'],
  [330, 'रक्तनील'],
  [345, 'पाटल'],
  [361, 'रक्त'],
];

const hueStem = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'रक्त';

const hueName = (hue: number): string => `${hueStem(hue)}ः`;

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'पारदर्शी';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'अतिगाढ' : l < 38 ? 'गाढ' : l > 85 ? 'अतिपाण्डु' : l > 65 ? 'पाण्डु' : '';
  let name: string;
  if (l < 6) name = 'कृष्णः';
  else if (l > 97) name = 'श्वेतः';
  else if (s < 10) name = `${lightness}धूसरः`;
  else {
    const hue = hueStem(color.hue);
    // Dark, muted reds and oranges read as brown.
    const brown = (hue === 'नारङ्ग' || hue === 'रक्त') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'धूसराभ' : s > 85 ? 'तीव्र' : ''}${brown ? 'कपिश' : hue}ः`;
  }
  return color.alpha < 1 ? `${name}, अपारदर्शिता ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'मार्जनम्',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'मार्जनम्',
  incomplete: 'कृपया मूल्यं पूर्यताम्।',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'वर्धनम्',
  decrement: 'ह्रासनम्',
  clear: 'मार्जनम्',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { other: 'सर्वाण्यक्षराणि लिख्यन्ताम् (संख्या: {0})' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { other: 'तारकासंख्या: {0} / {1}' },
  clear: 'मूल्याङ्कनमार्जनम्',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'न्यूनतमम्',
  end: 'अधिकतमम्',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'सञ्चिकाश्चीयन्तामत्र वा पात्यन्ताम्',
  uploadAll: 'उपारोपणम्',
  clearAll: 'मार्जनम्',
  removeFile: 'अपसारणम्: {0}',
  cancelFile: 'निरसनम्: {0}',
  retryFile: '{0}: पुनः प्रयत्नः',
  filesAdded: { other: 'योजितसञ्चिकासंख्या: {0}' },
  queued: 'सज्जम्',
  uploading: 'उपारोप्यते',
  uploaded: 'उपारोपितम्',
  error: 'उपारोपणं विफलम्',
  canceled: 'निरस्तम्',
  type: 'अयं सञ्चिकाप्रकारो नानुमतः',
  tooSmall: '{0} इत्यस्मादल्पम्',
  tooLarge: '{0} इत्यस्मादधिकम्',
  tooMany: { other: 'सञ्चिकासंख्या {0} इत्यस्मादधिका' },
  upload: 'उपारोपणं विफलम्',
  remove: 'अपसारणं विफलम्',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'हस्ताक्षरम्, रिक्तम्',
  signed: 'हस्ताक्षरम्, कृतम्',
  typeMode: 'स्वनाम लिख्यताम्',
  typeLabel: 'नाम',
  clear: 'मार्जनम्',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'वर्णः',
  dialog: 'वर्णचयनम्',
  area: 'वर्णगाढता दीप्तिश्च',
  colors: 'वर्णाः',
  recentColors: 'सद्यःप्रयुक्ता वर्णाः',
  noColor: 'वर्णो नास्ति',
  apply: 'प्रयोगः',
  cancel: 'निरसनम्',
  current: 'वर्तमानः',
  previous: 'पूर्वतनः',
  clear: 'मार्जनम्',
  hex: 'हेक्स्',
  switchToSwatches: 'वर्णपट्टिका दर्श्यन्ताम्',
  switchToArea: 'वर्णक्षेत्रं दर्श्यताम्',
  saturation: 'वर्णगाढता',
  brightness: 'दीप्तिः',
  hue: 'वर्णच्छाया',
  alpha: 'अपारदर्शिता',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'वर्णः',
  saturation: 'वर्णगाढता',
  brightness: 'दीप्तिः',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'वर्णच्छाया',
  alpha: 'अपारदर्शिता',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'मार्जनम्',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'वर्णो नास्ति',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'वर्णाः',
  noColor: 'वर्णो नास्ति',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'वाक्पाठान्तरणम्',
  start: 'श्रवणारम्भः',
  stop: 'श्रवणविरामः',
  unsupported: 'अस्मिञ्जालदर्शके वाक्परिचयो न समर्थ्यते',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'समर्पणम्',
});
