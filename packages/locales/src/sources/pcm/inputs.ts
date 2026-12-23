// Nigerian Pidgin text of the @salmonui/inputs families.

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description, in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'red'],
  [45, 'orange'],
  [70, 'yellow'],
  [100, 'yellow wey mix wit green'],
  [155, 'green'],
  [190, 'cyan'],
  [250, 'blue'],
  [285, 'purple'],
  [330, 'magenta'],
  [345, 'pink'],
  [361, 'red'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'red';

/** The color comes first and the rest follows it: "red, e dark well well, e dey shine". */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'you fit see through am';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ', e dark well well' : l < 38 ? ', e dark' : l > 85 ? ', e light well well' : l > 65 ? ', e light' : '';
  let name: string;
  if (l < 6) name = 'black';
  else if (l > 97) name = 'white';
  else if (s < 10) name = `gray${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'orange' || hue === 'red') && l < 38 && s < 85;
    name = `${brown ? 'brown' : hue}${lightness}${s < 35 ? ', e get small gray inside' : s > 85 ? ', e dey shine' : ''}`;
  }
  return color.alpha < 1 ? `${name}, e solid reach ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Clear am',
  showPassword: 'Show password',
  search: 'Find am',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Clear am',
  incomplete: 'Abeg complete wetin you dey put.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Add join',
  decrement: 'Comot small',
  clear: 'Clear am',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Put all di {0} character',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{0} star out of {1}',
  clear: 'Clear di rating',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Di one wey small pass',
  end: 'Di one wey big pass',
  thumb: 'Value {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Choose file or drop am here',
  uploadAll: 'Upload am',
  clearAll: 'Clear am',
  removeFile: 'Comot {0}',
  cancelFile: 'Cancel di upload of {0}',
  retryFile: 'Try {0} again',
  filesAdded: 'You don add {0} file',
  preparing: 'E dey process',
  queued: 'E don ready',
  uploading: 'E dey upload',
  uploaded: 'E don upload',
  error: 'Di upload no work',
  canceled: 'You don cancel am',
  type: 'You no fit use dis kain file',
  tooSmall: 'E small pass {0}',
  tooLarge: 'E big pass {0}',
  tooMany: 'Di files don pass {0}',
  upload: 'Di upload no work',
  remove: 'E no fit comot',
  previewFile: 'Preview {0}',
  downloadFile: 'Download {0}',
  rejected: 'Dem no gri di file',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Signature, notin dey inside',
  signed: 'Signature, pesin don sign am',
  typeMode: 'Make you type your name',
  typeLabel: 'Your name',
  clear: 'Clear am',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Color',
  dialog: 'Where you dey choose color',
  area: 'How di color strong and how e bright',
  colors: 'Color dem',
  recentColors: 'Colors wey you just use',
  noColor: 'No color dey',
  apply: 'Use am',
  cancel: 'Cancel am',
  current: 'Di one wey dey now',
  previous: 'Di one before',
  clear: 'Clear am',
  hex: 'Hex',
  switchToSwatches: 'Show di colors wey dey ready',
  switchToArea: 'Show where you go choose color',
  saturation: 'How di color strong',
  brightness: 'How e bright',
  hue: 'Hue',
  alpha: 'How e solid',
  format: 'Color format',
  solid: 'One color',
  gradient: 'Gradient',
  stop: 'Color stop {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Color',
  saturation: 'How di color strong',
  brightness: 'How e bright',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Hue',
  alpha: 'How e solid',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Clear am',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'No color dey',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Color dem',
  noColor: 'No color dey',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Turn wetin you talk to text',
  start: 'Start to dey listen',
  stop: 'No listen again',
  unsupported: 'Dis browser no fit sabi wetin you dey talk',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Submit am',
});
