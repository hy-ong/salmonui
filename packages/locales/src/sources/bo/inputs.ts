// Standard Tibetan text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read. */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'དམར་པོ'],
  [45, 'ལི་ཁྲི་ཁ'],
  [70, 'སེར་པོ'],
  [100, 'སེར་ལྗང'],
  [155, 'ལྗང་ཁུ'],
  [190, 'སྔོ་ལྗང'],
  [250, 'སྔོན་པོ'],
  [285, 'མུ་མེན་ཁ'],
  [330, 'དམར་སྨུག'],
  [345, 'དམར་སྐྱ'],
  [361, 'དམར་པོ'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'དམར་པོ';

// Tibetan puts the qualifiers after the color word, joined by a tsheg.
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'དྭངས་གསལ';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'ཧ་ཅང་ནག་ཁ' : l < 38 ? 'ནག་ཁ' : l > 85 ? 'ཧ་ཅང་སྐྱ་ཁ' : l > 65 ? 'སྐྱ་ཁ' : '';
  let name: string;
  if (l < 6) name = 'ནག་པོ';
  else if (l > 97) name = 'དཀར་པོ';
  else if (s < 10) name = ['ཐལ་མདོག', lightness].filter(Boolean).join('་');
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'ལི་ཁྲི་ཁ' || hue === 'དམར་པོ') && l < 38 && s < 85;
    const saturation = s < 35 ? 'ཐལ་ཁ' : s > 85 ? 'མདངས་ལྡན' : '';
    name = [brown ? 'སྨུག་པོ' : hue, saturation, lightness].filter(Boolean).join('་');
  }
  return color.alpha < 1 ? `${name}། མི་དྭངས་ཚད་${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'གཙང་སེལ',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'གཙང་སེལ',
  incomplete: 'ཐང་ཚད་ཆ་ཚང་འཇུག་རོགས།',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'སྣོན',
  decrement: 'འཕྲི',
  clear: 'གཙང་སེལ',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { other: 'ཡིག་འབྲུ་{0} ཚང་མ་འཇུག་རོགས།' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { other: 'སྐར་རྟགས་{1} ལས་ {0}' },
  clear: 'སྐར་རྟགས་གཙང་སེལ',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'ཆུང་མཐའ',
  end: 'ཆེ་མཐའ',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'ཡིག་ཆ་འདེམས་པའམ་འདིར་འཐེན་ནས་འཇོག',
  uploadAll: 'ཡར་སྐྱེལ',
  clearAll: 'གཙང་སེལ',
  removeFile: 'བསུབ: {0}',
  cancelFile: 'ཕྱིར་འཐེན: {0}',
  retryFile: 'ཡང་བསྐྱར་ཚོད་ལྟ: {0}',
  filesAdded: { other: 'ཡིག་ཆ་{0} ཁ་སྣོན་བྱས་ཟིན' },
  queued: 'གྲ་སྒྲིག་ཡོད',
  uploading: 'ཡར་སྐྱེལ་བཞིན་པ',
  uploaded: 'ཡར་སྐྱེལ་ཟིན',
  error: 'ཡར་སྐྱེལ་མ་ཐུབ',
  canceled: 'ཕྱིར་འཐེན་ཟིན',
  type: 'ཡིག་ཆའི་རིགས་འདི་ཆོག་མཆན་མེད',
  tooSmall: '{0} ལས་ཆུང་བ',
  tooLarge: '{0} ལས་ཆེ་བ',
  tooMany: { other: 'ཡིག་ཆ་{0} ལས་མང་བ' },
  upload: 'ཡར་སྐྱེལ་མ་ཐུབ',
  remove: 'བསུབ་མ་ཐུབ',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'མིང་རྟགས། སྟོང་པ',
  signed: 'མིང་རྟགས། བཀོད་ཟིན',
  typeMode: 'ཁྱེད་ཀྱི་མིང་འབྲི་རོགས',
  typeLabel: 'མིང',
  clear: 'གཙང་སེལ',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'ཁ་དོག',
  dialog: 'ཁ་དོག་འདེམས་ཆས',
  area: 'ཚོས་ཚད་དང་གསལ་ཚད',
  colors: 'ཁ་དོག',
  recentColors: 'ཉེ་ཆར་སྤྱད་པའི་ཁ་དོག',
  noColor: 'ཁ་དོག་མེད',
  apply: 'ལག་བསྟར',
  cancel: 'ཕྱིར་འཐེན',
  current: 'ད་ལྟའི་ཁ་དོག',
  previous: 'སྔོན་གྱི་ཁ་དོག',
  clear: 'གཙང་སེལ',
  hex: 'Hex',
  switchToSwatches: 'ཁ་དོག་དཔེ་མཚོན་སྟོན',
  switchToArea: 'ཁ་དོག་ས་ཁོངས་སྟོན',
  saturation: 'ཚོས་ཚད',
  brightness: 'གསལ་ཚད',
  hue: 'མདོག་རིགས',
  alpha: 'དྭངས་ཚད',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'ཁ་དོག',
  saturation: 'ཚོས་ཚད',
  brightness: 'གསལ་ཚད',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'མདོག་རིགས',
  alpha: 'དྭངས་ཚད',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'གཙང་སེལ',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'ཁ་དོག་མེད',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'ཁ་དོག',
  noColor: 'ཁ་དོག་མེད',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'སྐད་ཆ་ཡི་གེར་བསྒྱུར',
  start: 'ཉན་འགོ་འཛུགས',
  stop: 'ཉན་མཚམས་འཇོག',
  unsupported: 'དྲ་བཤར་ཆས་འདིས་སྐད་ཆ་ངོས་འཛིན་ལ་རྒྱབ་སྐྱོར་མི་བྱེད།',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'ཕུལ',
});
