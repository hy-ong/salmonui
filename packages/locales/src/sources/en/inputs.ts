// English text of the @salmonui/inputs families: the built-in text of the
// components, kept equal to it by `npm run locales:english`.

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
export interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'red'],
  [45, 'orange'],
  [70, 'yellow'],
  [100, 'yellow green'],
  [155, 'green'],
  [190, 'cyan'],
  [250, 'blue'],
  [285, 'purple'],
  [330, 'magenta'],
  [345, 'pink'],
  [361, 'red'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'red';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'transparent';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'very dark ' : l < 38 ? 'dark ' : l > 85 ? 'very light ' : l > 65 ? 'light ' : '';
  let name: string;
  if (l < 6) name = 'black';
  else if (l > 97) name = 'white';
  else if (s < 10) name = `${lightness}gray`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'orange' || hue === 'red') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'grayish ' : s > 85 ? 'vibrant ' : ''}${brown ? 'brown' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% opaque` : name;
}

export const textField = /* @__PURE__ */ Object.freeze({
  clear: 'Clear',
  showPassword: 'Show password',
  search: 'Search',
});

export const maskedField = /* @__PURE__ */ Object.freeze({
  clear: 'Clear',
  incomplete: 'Please complete the value.',
});

export const numberField = /* @__PURE__ */ Object.freeze({
  increment: 'Increment',
  decrement: 'Decrement',
  clear: 'Clear',
});

export const otpField = /* @__PURE__ */ Object.freeze({
  incomplete: { other: 'Enter all {0} characters' },
});

export const rating = /* @__PURE__ */ Object.freeze({
  item: { other: '{0} of {1} stars' },
  clear: 'Clear rating',
});

export const slider = /* @__PURE__ */ Object.freeze({
  start: 'Minimum',
  end: 'Maximum',
  thumb: 'Value {0}',
});

export const fileUpload = /* @__PURE__ */ Object.freeze({
  browse: 'Browse or drop files',
  uploadAll: 'Upload',
  clearAll: 'Clear',
  removeFile: 'Remove {0}',
  cancelFile: 'Cancel {0}',
  retryFile: 'Retry {0}',
  filesAdded: { other: '{0} files added' },
  preparing: 'Processing',
  queued: 'Ready',
  uploading: 'Uploading',
  uploaded: 'Uploaded',
  error: 'Upload failed',
  canceled: 'Canceled',
  type: 'File type not allowed',
  tooSmall: 'Smaller than {0}',
  tooLarge: 'Larger than {0}',
  tooMany: { other: 'More than {0} files' },
  upload: 'Upload failed',
  remove: 'Remove failed',
  previewFile: 'Preview {0}',
  downloadFile: 'Download {0}',
  rejected: 'File rejected',
});

export const signaturePad = /* @__PURE__ */ Object.freeze({
  empty: 'Signature, empty',
  signed: 'Signature, signed',
  typeMode: 'Type your name',
  typeLabel: 'Name',
  clear: 'Clear',
});

export const colorPicker = /* @__PURE__ */ Object.freeze({
  trigger: 'Color',
  dialog: 'Color picker',
  area: 'Saturation and brightness',
  colors: 'Colors',
  recentColors: 'Recent colors',
  noColor: 'No color',
  apply: 'Apply',
  cancel: 'Cancel',
  current: 'Current',
  previous: 'Previous',
  clear: 'Clear',
  hex: 'Hex',
  switchToSwatches: 'Show swatches',
  switchToArea: 'Show color area',
  saturation: 'Saturation',
  brightness: 'Brightness',
  hue: 'Hue',
  alpha: 'Alpha',
  format: 'Color format',
  solid: 'Solid',
  gradient: 'Gradient',
  stop: 'Color stop {0}',
  colorName,
  hueName,
});

export const colorArea = /* @__PURE__ */ Object.freeze({
  label: 'Color',
  saturation: 'Saturation',
  brightness: 'Brightness',
  colorName,
});

export const colorSlider = /* @__PURE__ */ Object.freeze({
  hue: 'Hue',
  alpha: 'Alpha',
  hueName,
});

export const colorField = /* @__PURE__ */ Object.freeze({
  clear: 'Clear',
});

export const colorSwatch = /* @__PURE__ */ Object.freeze({
  noColor: 'No color',
  colorName,
});

export const colorSwatchPicker = /* @__PURE__ */ Object.freeze({
  label: 'Colors',
  noColor: 'No color',
  colorName,
});

export const speechToText = /* @__PURE__ */ Object.freeze({
  label: 'Speech to text',
  start: 'Start listening',
  stop: 'Stop listening',
  unsupported: 'Speech recognition is not supported in this browser',
});

export const formRenderer = /* @__PURE__ */ Object.freeze({
  submit: 'Submit',
});
