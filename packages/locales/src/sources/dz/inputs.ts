// Dzongkha (Tibetan script) text of the @salmonui/inputs families. Dzongkha
// has only the plural category other; counted nouns do not change.

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description, in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'དམརཔོ'],
  [45, 'སེར་དམར'],
  [70, 'སེརཔོ'],
  [100, 'སེར་ལྗང'],
  [155, 'ལྗང་ཁུ'],
  [190, 'ཆུ་མདོག'],
  [250, 'སྔོནམ'],
  [285, 'སྨུགཔོ'],
  [330, 'དམར་སྨུག'],
  [345, 'དམར་སྐྱ'],
  [361, 'དམརཔོ'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'དམརཔོ';

/** A Dzongkha description of a color for `aria-valuetext` and swatch names: the hue, then saturation and lightness after it. */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'དྭངས་གསལ';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' ནག་ཁ་ ཧ་ཅང' : l < 38 ? ' ནག་ཁ' : l > 85 ? ' སྐྱ་ཁ་ ཧ་ཅང' : l > 65 ? ' སྐྱ་ཁ' : '';
  let name: string;
  if (l < 6) name = 'ནགཔོ';
  else if (l > 97) name = 'དཀརཔོ';
  else if (s < 10) name = `ཐལ་མདོག${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'སེར་དམར' || hue === 'དམརཔོ') && l < 38 && s < 85;
    name = `${brown ? 'སྨུག་ནག' : hue}${s < 35 ? ' ཐལ་ཁ' : s > 85 ? ' གསལ་ཁ' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% མི་དྭངས` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'བསལ',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'བསལ',
  incomplete: 'གནས་གོང་ ཡོངས་རྫོགས་ བཙུགས་གནང་།',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'ཡར་སྣོན',
  decrement: 'མར་ཕབ',
  clear: 'བསལ',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { other: 'ཡིག་འབྲུ་ {0} ཆ་མཉམ་ བཙུགས' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { other: 'སྐར་མ་ {1} ལས་ {0}' },
  clear: 'སྐར་ཚད་ བསལ',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'ཉུང་ཤོས',
  end: 'མང་ཤོས',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'ཡིག་སྣོད་ བརྡ་འཚོལ་ ཡང་ན་ ནཱ་ལུ་ བཞག',
  uploadAll: 'སྐྱེལ་བཙུགས',
  clearAll: 'བསལ',
  removeFile: '{0} བཏོན',
  cancelFile: '{0} ཆ་མེད་གཏང',
  retryFile: '{0} ལོག་རྩོལ་བསྐྱེད',
  filesAdded: { other: 'ཡིག་སྣོད་ {0} ཁ་སྐོང་འབད་ཡི' },
  queued: 'གྲ་སྒྲིག་ཡོད',
  uploading: 'སྐྱེལ་བཙུགས་འབད་དོ',
  uploaded: 'སྐྱེལ་བཙུགས་འབད་ཡི',
  error: 'སྐྱེལ་བཙུགས་ འཐུས་ཤོར་ཞུགས་ཡི',
  canceled: 'ཆ་མེད་བཏང་ཡི',
  type: 'ཡིག་སྣོད་ཀྱི་ དབྱེ་བ་ ཆོག་ཐམ་ མེད',
  tooSmall: '{0} ལས་ ཆུང་བ',
  tooLarge: '{0} ལས་ ཆེ་བ',
  tooMany: { other: 'ཡིག་སྣོད་ {0} ལས་ ལྷགཔ' },
  upload: 'སྐྱེལ་བཙུགས་ འཐུས་ཤོར་ཞུགས་ཡི',
  remove: 'བཏོན་ནི་ འཐུས་ཤོར་ཞུགས་ཡི',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'མིང་རྟགས, སྟོངམ',
  signed: 'མིང་རྟགས, བཀོད་ཡོདཔ',
  typeMode: 'ཁྱོད་ཀྱི་ མིང་ ཡིག་དཔར་རྐྱབ',
  typeLabel: 'མིང',
  clear: 'བསལ',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'ཚོས་གཞི',
  dialog: 'ཚོས་གཞི་ གདམ་ཆས',
  area: 'ཚ་ཚད་དང་ གསལ་ཚད',
  colors: 'ཚོས་གཞི་ཚུ',
  recentColors: 'ཉེ་དྲག་གི་ ཚོས་གཞི',
  noColor: 'ཚོས་གཞི་ མེད',
  apply: 'ལག་ལེན་འཐབ',
  cancel: 'ཆ་མེད་གཏང',
  current: 'ད་ལྟོ',
  previous: 'ཧེ་མམ',
  clear: 'བསལ',
  hex: 'Hex',
  switchToSwatches: 'ཚོས་གཞིའི་ དཔེ་ཚད་ སྟོན',
  switchToArea: 'ཚོས་གཞིའི་ ས་ཁོངས་ སྟོན',
  saturation: 'ཚོས་གཞིའི་ ཚ་ཚད',
  brightness: 'གསལ་ཚད',
  hue: 'ཚོས་གཞིའི་ རིགས',
  alpha: 'མི་དྭངས་ཚད',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'ཚོས་གཞི',
  saturation: 'ཚོས་གཞིའི་ ཚ་ཚད',
  brightness: 'གསལ་ཚད',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'ཚོས་གཞིའི་ རིགས',
  alpha: 'མི་དྭངས་ཚད',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'བསལ',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'ཚོས་གཞི་ མེད',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'ཚོས་གཞི་ཚུ',
  noColor: 'ཚོས་གཞི་ མེད',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'སྐད་ལས་ ཚིག་ཡིག',
  start: 'ཉན་ནི་ འགོ་བཙུགས',
  stop: 'ཉན་ནི་ བཀག',
  unsupported: 'བརྡ་འཚོལ་བ་ འདི་ནང་ སྐད་ངོས་འཛིན་ མི་འཐོབ།',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'ཕུལ',
});
