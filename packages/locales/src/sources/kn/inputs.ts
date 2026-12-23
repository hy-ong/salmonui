// Kannada text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'ಕೆಂಪು'],
  [45, 'ಕಿತ್ತಳೆ'],
  [70, 'ಹಳದಿ'],
  [100, 'ಹಳದಿ ಮಿಶ್ರಿತ ಹಸಿರು'],
  [155, 'ಹಸಿರು'],
  [190, 'ಸಯಾನ್'],
  [250, 'ನೀಲಿ'],
  [285, 'ನೇರಳೆ'],
  [330, 'ಮೆಜೆಂಟಾ'],
  [345, 'ಗುಲಾಬಿ'],
  [361, 'ಕೆಂಪು'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'ಕೆಂಪು';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'ಪಾರದರ್ಶಕ';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'ಅತಿ ಗಾಢ ' : l < 38 ? 'ಗಾಢ ' : l > 85 ? 'ಅತಿ ತಿಳಿ ' : l > 65 ? 'ತಿಳಿ ' : '';
  let name: string;
  if (l < 6) name = 'ಕಪ್ಪು';
  else if (l > 97) name = 'ಬಿಳಿ';
  else if (s < 10) name = `${lightness}ಬೂದು`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'ಕಿತ್ತಳೆ' || hue === 'ಕೆಂಪು') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'ಬೂದು ಮಿಶ್ರಿತ ' : s > 85 ? 'ಉಜ್ವಲ ' : ''}${brown ? 'ಕಂದು' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% ಅಪಾರದರ್ಶಕ` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ತೆರವುಗೊಳಿಸಿ',
  showPassword: 'ಪಾಸ್‌ವರ್ಡ್ ತೋರಿಸಿ',
  search: 'ಹುಡುಕಿ',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ತೆರವುಗೊಳಿಸಿ',
  incomplete: 'ದಯವಿಟ್ಟು ಮೌಲ್ಯವನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'ಹೆಚ್ಚಿಸಿ',
  decrement: 'ಕಡಿಮೆ ಮಾಡಿ',
  clear: 'ತೆರವುಗೊಳಿಸಿ',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'ಎಲ್ಲಾ ಅಕ್ಷರಗಳನ್ನು ನಮೂದಿಸಿ (ಒಟ್ಟು {0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'ನಕ್ಷತ್ರಗಳು: {0} / {1}',
  clear: 'ರೇಟಿಂಗ್ ತೆರವುಗೊಳಿಸಿ',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'ಕನಿಷ್ಠ',
  end: 'ಗರಿಷ್ಠ',
  thumb: 'ಮೌಲ್ಯ {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'ಫೈಲ್‌ಗಳನ್ನು ಬ್ರೌಸ್ ಮಾಡಿ ಅಥವಾ ಇಲ್ಲಿಗೆ ಎಳೆದು ಬಿಡಿ',
  uploadAll: 'ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
  clearAll: 'ತೆರವುಗೊಳಿಸಿ',
  removeFile: 'ತೆಗೆದುಹಾಕಿ: {0}',
  cancelFile: 'ರದ್ದುಮಾಡಿ: {0}',
  retryFile: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ: {0}',
  filesAdded: { one: '{0} ಫೈಲ್ ಸೇರಿಸಲಾಗಿದೆ', other: '{0} ಫೈಲ್‌ಗಳನ್ನು ಸೇರಿಸಲಾಗಿದೆ' },
  preparing: 'ಪ್ರಕ್ರಿಯೆಗೊಳ್ಳುತ್ತಿದೆ',
  queued: 'ಸಿದ್ಧವಾಗಿದೆ',
  uploading: 'ಅಪ್‌ಲೋಡ್ ಆಗುತ್ತಿದೆ',
  uploaded: 'ಅಪ್‌ಲೋಡ್ ಆಗಿದೆ',
  error: 'ಅಪ್‌ಲೋಡ್ ವಿಫಲವಾಗಿದೆ',
  canceled: 'ರದ್ದುಮಾಡಲಾಗಿದೆ',
  type: 'ಈ ಪ್ರಕಾರದ ಫೈಲ್‌ಗೆ ಅನುಮತಿ ಇಲ್ಲ',
  tooSmall: 'ಕನಿಷ್ಠ ಗಾತ್ರಕ್ಕಿಂತ ಚಿಕ್ಕದಾಗಿದೆ: {0}',
  tooLarge: 'ಗರಿಷ್ಠ ಗಾತ್ರಕ್ಕಿಂತ ದೊಡ್ಡದಾಗಿದೆ: {0}',
  tooMany: 'ಫೈಲ್‌ಗಳ ಗರಿಷ್ಠ ಸಂಖ್ಯೆಯನ್ನು ಮೀರಿದೆ: {0}',
  upload: 'ಅಪ್‌ಲೋಡ್ ವಿಫಲವಾಗಿದೆ',
  remove: 'ತೆಗೆದುಹಾಕಲಾಗಲಿಲ್ಲ',
  previewFile: 'ಪೂರ್ವವೀಕ್ಷಿಸಿ: {0}',
  downloadFile: 'ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ: {0}',
  rejected: 'ಫೈಲ್ ತಿರಸ್ಕರಿಸಲಾಗಿದೆ',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'ಸಹಿ, ಖಾಲಿ',
  signed: 'ಸಹಿ, ಸಹಿ ಮಾಡಲಾಗಿದೆ',
  typeMode: 'ನಿಮ್ಮ ಹೆಸರನ್ನು ಟೈಪ್ ಮಾಡಿ',
  typeLabel: 'ಹೆಸರು',
  clear: 'ತೆರವುಗೊಳಿಸಿ',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'ಬಣ್ಣ',
  dialog: 'ಬಣ್ಣ ಆಯ್ಕೆ ಪರಿಕರ',
  area: 'ವರ್ಣ ಸಾಂದ್ರತೆ ಮತ್ತು ಪ್ರಕಾಶ',
  colors: 'ಬಣ್ಣಗಳು',
  recentColors: 'ಇತ್ತೀಚಿನ ಬಣ್ಣಗಳು',
  noColor: 'ಬಣ್ಣವಿಲ್ಲ',
  apply: 'ಅನ್ವಯಿಸಿ',
  cancel: 'ರದ್ದುಮಾಡಿ',
  current: 'ಪ್ರಸ್ತುತ',
  previous: 'ಹಿಂದಿನ',
  clear: 'ತೆರವುಗೊಳಿಸಿ',
  hex: 'Hex',
  switchToSwatches: 'ಬಣ್ಣದ ಮಾದರಿಗಳನ್ನು ತೋರಿಸಿ',
  switchToArea: 'ಬಣ್ಣದ ಪ್ರದೇಶವನ್ನು ತೋರಿಸಿ',
  saturation: 'ವರ್ಣ ಸಾಂದ್ರತೆ',
  brightness: 'ಪ್ರಕಾಶ',
  hue: 'ವರ್ಣ',
  alpha: 'ಅಪಾರದರ್ಶಕತೆ',
  format: 'ಬಣ್ಣದ ಸ್ವರೂಪ',
  solid: 'ಏಕವರ್ಣ',
  gradient: 'ಗ್ರೇಡಿಯಂಟ್',
  stop: 'ಬಣ್ಣದ ನಿಲುಗಡೆ {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'ಬಣ್ಣ',
  saturation: 'ವರ್ಣ ಸಾಂದ್ರತೆ',
  brightness: 'ಪ್ರಕಾಶ',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'ವರ್ಣ',
  alpha: 'ಅಪಾರದರ್ಶಕತೆ',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ತೆರವುಗೊಳಿಸಿ',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'ಬಣ್ಣವಿಲ್ಲ',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'ಬಣ್ಣಗಳು',
  noColor: 'ಬಣ್ಣವಿಲ್ಲ',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'ಧ್ವನಿಯಿಂದ ಪಠ್ಯ',
  start: 'ಆಲಿಸಲು ಪ್ರಾರಂಭಿಸಿ',
  stop: 'ಆಲಿಸುವುದನ್ನು ನಿಲ್ಲಿಸಿ',
  unsupported: 'ಈ ಬ್ರೌಸರ್ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆಯನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'ಸಲ್ಲಿಸಿ',
});
