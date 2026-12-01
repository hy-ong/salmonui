// Kuvi (Odia script) text of the @salmonui/inputs families.
// Transcribed word by word from the Latin-script kxv pack.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read. */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'ନାଲି'],
  [45, 'କମଲା'],
  [70, 'ହଲଦିଆ'],
  [100, 'ହଲଦିଆ ସବୁଜା'],
  [155, 'ସବୁଜା'],
  [190, 'ଆକାସୀ'],
  [250, 'ନିଲା'],
  [285, 'ବୈଗନି'],
  [330, 'ଗାଢ଼ା ଗୋଲାପି'],
  [345, 'ଗୋଲାପି'],
  [361, 'ନାଲି'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'ନାଲି';

// The color first, then its saturation and lightness after commas.
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'ସ୍ୱଛା';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ', ବହୁତ ଗାଢ଼ା' : l < 38 ? ', ଗାଢ଼ା' : l > 85 ? ', ବହୁତ ହଲ୍କା' : l > 65 ? ', ହଲ୍କା' : '';
  let name: string;
  if (l < 6) name = 'କଲା';
  else if (l > 97) name = 'ଧଲା';
  else if (s < 10) name = `ଧୂସର${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'କମଲା' || hue === 'ନାଲି') && l < 38 && s < 85;
    name = `${brown ? 'ବାଦାମି' : hue}${s < 35 ? ', ଧୂସର ଛାୟା' : s > 85 ? ', ଉଜ୍ଜ୍ୱଲ' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, ଅସ୍ୱଛତା ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ସଫା କିମୁ',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ସଫା କିମୁ',
  incomplete: 'ଦୟାକରି ପୂର୍ନା ମୁଲ୍ଯା ଲେଖା କିମୁ.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'ବଢ଼ା କିମୁ',
  decrement: 'କମା କିମୁ',
  clear: 'ସଫା କିମୁ',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'ସବୁ {0} ଅଖ୍ଯର ଲେଖା କିମୁ',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'ତାରା: {0} / {1}',
  clear: 'ମୁଲ୍ଯାୟନ ସଫା କିମୁ',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'ନ୍ଯୁନ୍ତମ',
  end: 'ଅଧିକତମ',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'ଫାଇଲ ଖୋଜା କିମୁ ଆଆତେଁ ଟାନ କିମୁ',
  uploadAll: 'ଅପ୍ଲୋଡ କିମୁ',
  clearAll: 'ସଫା କିମୁ',
  removeFile: 'କାଢ଼ା କିମୁ: {0}',
  cancelFile: 'ବାତିଲ କିମୁ: {0}',
  retryFile: 'ପୁନର ଚେସ୍ଟା କିମୁ: {0}',
  filesAdded: 'ଫାଇଲ ଜୋଡ଼ା ସେସା: {0}',
  queued: 'ତିଆରି',
  uploading: 'ଅପ୍ଲୋଡ ଚାଲୁ',
  uploaded: 'ଅପ୍ଲୋଡ ସେସା',
  error: 'ଅପ୍ଲୋଡ ଫେଲ',
  canceled: 'ବାତିଲ ସେସା',
  type: 'ଫାଇଲ ପ୍ରକାର ଅନୁମତି ନାଇ',
  tooSmall: 'ଅଧିକ ସାନା: {0} ନ୍ଯୁନ୍ତମ',
  tooLarge: 'ଅଧିକ ବଡ଼ା: {0} ଅଧିକତମ',
  tooMany: 'ଅଧିକ ଫାଇଲ: {0} ଅଧିକତମ',
  upload: 'ଅପ୍ଲୋଡ ଫେଲ',
  remove: 'କାଢ଼ା ଫେଲ',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'ଦସ୍ତଖତ, ଖାଲି',
  signed: 'ଦସ୍ତଖତ, ସେସା',
  typeMode: 'ନାମ ଲେଖା କିମୁ',
  typeLabel: 'ନାମ',
  clear: 'ସଫା କିମୁ',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'ରଙ୍ଗ',
  dialog: 'ରଙ୍ଗ ବାଛା',
  area: 'ରଙ୍ଗ ଗାଢ଼ତା ଅଡ଼େ ଉଜ୍ଜ୍ୱଲ୍ତା',
  colors: 'ରଙ୍ଗ',
  recentColors: 'ନୁଆ ବ୍ଯବହାର ରଙ୍ଗ',
  noColor: 'ରଙ୍ଗ ନାଇ',
  apply: 'ଲାଗୁ କିମୁ',
  cancel: 'ବାତିଲ କିମୁ',
  current: 'ବର୍ତମାନ',
  previous: 'ପୁର୍ବା',
  clear: 'ସଫା କିମୁ',
  hex: 'ହେକ୍ସ',
  switchToSwatches: 'ରଙ୍ଗ ନମୁନା ଦେଖା କିମୁ',
  switchToArea: 'ରଙ୍ଗ କ୍ଷେତ୍ରା ଦେଖା କିମୁ',
  saturation: 'ରଙ୍ଗ ଗାଢ଼ତା',
  brightness: 'ଉଜ୍ଜ୍ୱଲ୍ତା',
  hue: 'ରଙ୍ଗ ଛାୟା',
  alpha: 'ଅଲ୍ଫା',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'ରଙ୍ଗ',
  saturation: 'ରଙ୍ଗ ଗାଢ଼ତା',
  brightness: 'ଉଜ୍ଜ୍ୱଲ୍ତା',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'ରଙ୍ଗ ଛାୟା',
  alpha: 'ଅଲ୍ଫା',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ସଫା କିମୁ',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'ରଙ୍ଗ ନାଇ',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'ରଙ୍ଗ',
  noColor: 'ରଙ୍ଗ ନାଇ',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'କଥା ଲେଖା',
  start: 'ସୁନା ଆରମ୍ଭା କିମୁ',
  stop: 'ସୁନା ବନ୍ଦ କିମୁ',
  unsupported: 'ଈ ବ୍ରାଉଜର: କଥା ଚିଂହା ଉପଲବ୍ଧା ନାଇ',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'ଜମା କିମୁ',
});
