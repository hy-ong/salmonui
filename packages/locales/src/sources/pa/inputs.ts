// Punjabi (Gurmukhi) text of the @salmonui/inputs families.

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description, in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'ਲਾਲ'],
  [45, 'ਸੰਤਰੀ'],
  [70, 'ਪੀਲਾ'],
  [100, 'ਪੀਲਾ-ਹਰਾ'],
  [155, 'ਹਰਾ'],
  [190, 'ਸਿਆਨ'],
  [250, 'ਨੀਲਾ'],
  [285, 'ਜਾਮਨੀ'],
  [330, 'ਮੈਜੈਂਟਾ'],
  [345, 'ਗੁਲਾਬੀ'],
  [361, 'ਲਾਲ'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'ਲਾਲ';

/** The adjectives agree with the masculine noun "ਰੰਗ" (color). */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'ਪਾਰਦਰਸ਼ੀ';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'ਬਹੁਤ ਗੂੜ੍ਹਾ ' : l < 38 ? 'ਗੂੜ੍ਹਾ ' : l > 85 ? 'ਬਹੁਤ ਹਲਕਾ ' : l > 65 ? 'ਹਲਕਾ ' : '';
  let name: string;
  if (l < 6) name = 'ਕਾਲਾ';
  else if (l > 97) name = 'ਚਿੱਟਾ';
  else if (s < 10) name = `${lightness}ਸਲੇਟੀ`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'ਸੰਤਰੀ' || hue === 'ਲਾਲ') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'ਸਲੇਟੀ ਭਾਅ ਵਾਲਾ ' : s > 85 ? 'ਚਮਕੀਲਾ ' : ''}${brown ? 'ਭੂਰਾ' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% ਅਪਾਰਦਰਸ਼ੀ` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ਸਾਫ਼ ਕਰੋ',
  showPassword: 'ਪਾਸਵਰਡ ਦਿਖਾਓ',
  search: 'ਖੋਜੋ',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ਸਾਫ਼ ਕਰੋ',
  incomplete: 'ਕਿਰਪਾ ਕਰਕੇ ਪੂਰਾ ਮੁੱਲ ਭਰੋ।',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'ਵਧਾਓ',
  decrement: 'ਘਟਾਓ',
  clear: 'ਸਾਫ਼ ਕਰੋ',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'ਸਾਰੇ ਅੱਖਰ ਦਰਜ ਕਰੋ (ਕੁੱਲ {0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'ਤਾਰੇ: {1} ਵਿੱਚੋਂ {0}',
  clear: 'ਰੇਟਿੰਗ ਹਟਾਓ',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'ਘੱਟੋ-ਘੱਟ ਮੁੱਲ',
  end: 'ਵੱਧ ਤੋਂ ਵੱਧ ਮੁੱਲ',
  thumb: 'ਮੁੱਲ {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'ਫ਼ਾਈਲਾਂ ਚੁਣੋ ਜਾਂ ਇੱਥੇ ਛੱਡੋ',
  uploadAll: 'ਅੱਪਲੋਡ ਕਰੋ',
  clearAll: 'ਸਾਫ਼ ਕਰੋ',
  removeFile: 'ਹਟਾਓ: {0}',
  cancelFile: 'ਰੱਦ ਕਰੋ: {0}',
  retryFile: 'ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ: {0}',
  filesAdded: { one: '{0} ਫ਼ਾਈਲ ਸ਼ਾਮਲ ਕੀਤੀ ਗਈ', other: '{0} ਫ਼ਾਈਲਾਂ ਸ਼ਾਮਲ ਕੀਤੀਆਂ ਗਈਆਂ' },
  preparing: 'ਪ੍ਰਕਿਰਿਆ ਜਾਰੀ ਹੈ',
  queued: 'ਤਿਆਰ',
  uploading: 'ਅੱਪਲੋਡ ਹੋ ਰਿਹਾ ਹੈ',
  uploaded: 'ਅੱਪਲੋਡ ਹੋ ਗਿਆ',
  error: 'ਅੱਪਲੋਡ ਅਸਫਲ ਰਿਹਾ',
  canceled: 'ਰੱਦ ਕੀਤਾ ਗਿਆ',
  type: 'ਇਸ ਕਿਸਮ ਦੀ ਫ਼ਾਈਲ ਦੀ ਇਜਾਜ਼ਤ ਨਹੀਂ ਹੈ',
  tooSmall: '{0} ਤੋਂ ਛੋਟੀ',
  tooLarge: '{0} ਤੋਂ ਵੱਡੀ',
  tooMany: '{0} ਤੋਂ ਵੱਧ ਫ਼ਾਈਲਾਂ',
  upload: 'ਅੱਪਲੋਡ ਅਸਫਲ ਰਿਹਾ',
  remove: 'ਹਟਾਉਣਾ ਅਸਫਲ ਰਿਹਾ',
  previewFile: 'ਝਲਕ ਵੇਖੋ: {0}',
  downloadFile: 'ਡਾਊਨਲੋਡ ਕਰੋ: {0}',
  rejected: 'ਫ਼ਾਈਲ ਅਸਵੀਕਾਰ ਕੀਤੀ ਗਈ',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'ਦਸਤਖ਼ਤ, ਖਾਲੀ',
  signed: 'ਦਸਤਖ਼ਤ, ਕੀਤੇ ਹੋਏ',
  typeMode: 'ਆਪਣਾ ਨਾਂ ਟਾਈਪ ਕਰੋ',
  typeLabel: 'ਨਾਂ',
  clear: 'ਸਾਫ਼ ਕਰੋ',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'ਰੰਗ',
  dialog: 'ਰੰਗ ਚੋਣਕਾਰ',
  area: 'ਰੰਗ ਦੀ ਗਹਿਰਾਈ ਅਤੇ ਚਮਕ',
  colors: 'ਰੰਗ',
  recentColors: 'ਹਾਲ ਹੀ ਵਿੱਚ ਵਰਤੇ ਰੰਗ',
  noColor: 'ਕੋਈ ਰੰਗ ਨਹੀਂ',
  apply: 'ਲਾਗੂ ਕਰੋ',
  cancel: 'ਰੱਦ ਕਰੋ',
  current: 'ਮੌਜੂਦਾ',
  previous: 'ਪਿਛਲਾ',
  clear: 'ਸਾਫ਼ ਕਰੋ',
  hex: 'Hex ਕੋਡ',
  switchToSwatches: 'ਰੰਗਾਂ ਦੇ ਨਮੂਨੇ ਦਿਖਾਓ',
  switchToArea: 'ਰੰਗ ਖੇਤਰ ਦਿਖਾਓ',
  saturation: 'ਰੰਗ ਦੀ ਗਹਿਰਾਈ',
  brightness: 'ਚਮਕ',
  hue: 'ਰੰਗਤ',
  alpha: 'ਅਪਾਰਦਰਸ਼ਤਾ',
  format: 'ਰੰਗ ਫਾਰਮੈਟ',
  solid: 'ਇਕਹਿਰਾ ਰੰਗ',
  gradient: 'ਗ੍ਰੇਡੀਐਂਟ',
  stop: 'ਰੰਗ ਸਟਾਪ {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'ਰੰਗ',
  saturation: 'ਰੰਗ ਦੀ ਗਹਿਰਾਈ',
  brightness: 'ਚਮਕ',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'ਰੰਗਤ',
  alpha: 'ਅਪਾਰਦਰਸ਼ਤਾ',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ਸਾਫ਼ ਕਰੋ',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'ਕੋਈ ਰੰਗ ਨਹੀਂ',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'ਰੰਗ',
  noColor: 'ਕੋਈ ਰੰਗ ਨਹੀਂ',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'ਬੋਲੀ ਤੋਂ ਲਿਖਤ',
  start: 'ਸੁਣਨਾ ਸ਼ੁਰੂ ਕਰੋ',
  stop: 'ਸੁਣਨਾ ਬੰਦ ਕਰੋ',
  unsupported: 'ਇਹ ਬ੍ਰਾਊਜ਼ਰ ਬੋਲੀ ਦੀ ਪਛਾਣ ਦਾ ਸਮਰਥਨ ਨਹੀਂ ਕਰਦਾ',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'ਜਮ੍ਹਾਂ ਕਰੋ',
});
