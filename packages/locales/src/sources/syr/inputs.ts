// Classical Syriac text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'ܣܘܡܩܐ'],
  [45, 'ܐܬܪܘܓܝܐ'],
  [70, 'ܫܥܘܬܢܝܐ'],
  [100, 'ܝܘܪܩܐ ܫܥܘܬܢܝܐ'],
  [155, 'ܝܘܪܩܐ'],
  [190, 'ܬܟܠܝܐ ܝܘܪܩܢܝܐ'],
  [250, 'ܬܟܠܝܐ'],
  [285, 'ܐܪܓܘܢܝܐ'],
  [330, 'ܐܪܓܘܢܝܐ ܣܘܡܩܐ'],
  [345, 'ܘܪܕܢܝܐ'],
  [361, 'ܣܘܡܩܐ'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'ܣܘܡܩܐ';

// Adjectives follow the color word, all in the masculine of ܓܘܢܐ.
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'ܫܦܝܐ';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'ܚܫܘܟܐ ܛܒ' : l < 38 ? 'ܚܫܘܟܐ' : l > 85 ? 'ܢܗܝܪܐ ܛܒ' : l > 65 ? 'ܢܗܝܪܐ' : '';
  let name: string;
  if (l < 6) name = 'ܐܘܟܡܐ';
  else if (l > 97) name = 'ܚܘܪܐ';
  else if (s < 10) name = ['ܩܛܡܢܝܐ', lightness].filter(Boolean).join(' ');
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'ܐܬܪܘܓܝܐ' || hue === 'ܣܘܡܩܐ') && l < 38 && s < 85;
    const saturation = s < 35 ? 'ܩܛܡܢܝܐ ܩܠܝܠ' : s > 85 ? 'ܙܗܝܐ' : '';
    name = [brown ? 'ܫܚܝܡܐ' : hue, saturation, lightness].filter(Boolean).join(' ');
  }
  return color.alpha < 1 ? `${name}، ${Math.round(color.alpha * 100)}% ܥܡܛܢܘܬܐ` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ܕܟܝ',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ܕܟܝ',
  incomplete: 'ܫܠܡ ܛܝܡܐ.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'ܐܘܣܦ',
  decrement: 'ܒܨܪ',
  clear: 'ܕܟܝ',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'ܟܬܘܒ {0} ܐܬܘܬܐ', other: 'ܟܬܘܒ ܟܠܗܝܢ {0} ܐܬܘ̈ܬܐ' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'ܟܘ̈ܟܒܐ: {0} ܡܢ {1}',
  clear: 'ܕܟܝ ܫܘܡܐ',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'ܬܚܘܡܐ ܬܚܬܝܐ',
  end: 'ܬܚܘܡܐ ܥܠܝܐ',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'ܓܒܝ ܐܘ ܫܕܝ ܦܢܩܝ̈ܬܐ ܠܗܪܟܐ',
  uploadAll: 'ܐܣܩ',
  clearAll: 'ܕܟܝ',
  removeFile: 'ܫܩܘܠ: {0}',
  cancelFile: 'ܒܛܠ: {0}',
  retryFile: 'ܢܣܝ ܬܘܒ: {0}',
  filesAdded: { one: '{0} ܦܢܩܝܬܐ ܐܬܬܘܣܦܬ', other: '{0} ܦܢܩܝ̈ܬܐ ܐܬܬܘܣܦ̈' },
  queued: 'ܡܛܝܒܐ',
  uploading: 'ܡܬܣܩܐ',
  uploaded: 'ܐܬܣܩܬ',
  error: 'ܐܣܩܬܐ ܠܐ ܐܨܠܚܬ',
  canceled: 'ܐܬܒܛܠܬ',
  type: 'ܓܢܣܐ ܕܦܢܩܝܬܐ ܠܐ ܫܠܝܛ',
  tooSmall: 'ܙܥܘܪܬܐ ܡܢ {0}',
  tooLarge: 'ܪܒܬܐ ܡܢ {0}',
  tooMany: { one: 'ܝܬܝܪ ܡܢ {0} ܦܢܩܝܬܐ', other: 'ܝܬܝܪ ܡܢ {0} ܦܢܩܝ̈ܬܐ' },
  upload: 'ܐܣܩܬܐ ܠܐ ܐܨܠܚܬ',
  remove: 'ܫܩܠܬܐ ܠܐ ܐܨܠܚܬ',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'ܪܘܫܡܐ، ܣܦܝܩ',
  signed: 'ܪܘܫܡܐ، ܪܫܝܡ',
  typeMode: 'ܟܬܘܒ ܫܡܟ',
  typeLabel: 'ܫܡܐ',
  clear: 'ܕܟܝ',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'ܓܘܢܐ',
  dialog: 'ܓܒܝܬܐ ܕܓܘܢܐ',
  area: 'ܡܠܝܘܬܐ ܘܢܗܝܪܘܬܐ',
  colors: 'ܓܘ̈ܢܐ',
  recentColors: 'ܓܘ̈ܢܐ ܕܡܢ ܩܠܝܠ',
  noColor: 'ܠܐ ܓܘܢܐ',
  apply: 'ܣܝܡ',
  cancel: 'ܒܛܠ',
  current: 'ܗܫܝܐ',
  previous: 'ܕܩܕܡ',
  clear: 'ܕܟܝ',
  hex: 'ܩܘܕ HEX',
  switchToSwatches: 'ܚܘܝ ܓܘ̈ܢܐ ܡܛܝ̈ܒܐ',
  switchToArea: 'ܚܘܝ ܦܢܝܬܐ ܕܓܘܢܐ',
  saturation: 'ܡܠܝܘܬܐ ܕܓܘܢܐ',
  brightness: 'ܢܗܝܪܘܬܐ',
  hue: 'ܨܒܥܐ',
  alpha: 'ܥܡܛܢܘܬܐ',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'ܓܘܢܐ',
  saturation: 'ܡܠܝܘܬܐ ܕܓܘܢܐ',
  brightness: 'ܢܗܝܪܘܬܐ',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'ܨܒܥܐ',
  alpha: 'ܥܡܛܢܘܬܐ',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ܕܟܝ',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'ܠܐ ܓܘܢܐ',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'ܓܘ̈ܢܐ',
  noColor: 'ܠܐ ܓܘܢܐ',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'ܡܡܠܠܐ ܠܟܬܒܐ',
  start: 'ܫܪܝ ܫܡܥܐ',
  stop: 'ܟܠܝ ܫܡܥܐ',
  unsupported: 'ܫܘܕܥܐ ܕܡܡܠܠܐ ܠܐ ܡܫܬܟܚ ܒܡܕܝܩܢܐ ܗܢܐ',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'ܫܕܪ',
});
