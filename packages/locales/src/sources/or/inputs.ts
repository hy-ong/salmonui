// Odia text of the @salmonui/inputs families. Nouns do not change after a
// number, so counted texts are one string.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'ଲାଲ'],
  [45, 'କମଳା'],
  [70, 'ହଳଦିଆ'],
  [100, 'ହଳଦିଆ ସବୁଜ'],
  [155, 'ସବୁଜ'],
  [190, 'ସିଆନ୍'],
  [250, 'ନୀଳ'],
  [285, 'ବାଇଗଣି'],
  [330, 'ମାଜେଣ୍ଟା'],
  [345, 'ଗୋଲାପି'],
  [361, 'ଲାଲ'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'ଲାଲ';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'ସ୍ୱଚ୍ଛ';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'ଅତି ଗାଢ଼ ' : l < 38 ? 'ଗାଢ଼ ' : l > 85 ? 'ଅତି ହାଲୁକା ' : l > 65 ? 'ହାଲୁକା ' : '';
  let name: string;
  if (l < 6) name = 'କଳା';
  else if (l > 97) name = 'ଧଳା';
  else if (s < 10) name = `${lightness}ଧୂସର`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'କମଳା' || hue === 'ଲାଲ') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'ଧୂସରାଭ ' : s > 85 ? 'ଉଜ୍ଜ୍ୱଳ ' : ''}${brown ? 'ବାଦାମୀ' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% ଅସ୍ୱଚ୍ଛ` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ଖାଲି କରନ୍ତୁ',
  showPassword: 'ପାସୱାର୍ଡ ଦେଖାନ୍ତୁ',
  search: 'ଖୋଜନ୍ତୁ',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ଖାଲି କରନ୍ତୁ',
  incomplete: 'ମୂଲ୍ୟଟି ସମ୍ପୂର୍ଣ୍ଣ ଭାବେ ଲେଖନ୍ତୁ।',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'ବଢ଼ାନ୍ତୁ',
  decrement: 'କମାନ୍ତୁ',
  clear: 'ଖାଲି କରନ୍ତୁ',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'ସମସ୍ତ {0}ଟି ଅକ୍ଷର ଲେଖନ୍ତୁ',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{1}ଟି ତାରା ମଧ୍ୟରୁ {0}',
  clear: 'ରେଟିଂ ହଟାନ୍ତୁ',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'ସର୍ବନିମ୍ନ',
  end: 'ସର୍ବାଧିକ',
  thumb: 'ମୂଲ୍ୟ {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'ଫାଇଲ୍ ବାଛନ୍ତୁ କିମ୍ବା ଏଠାରେ ଛାଡ଼ନ୍ତୁ',
  uploadAll: 'ଅପଲୋଡ୍ କରନ୍ତୁ',
  clearAll: 'ଖାଲି କରନ୍ତୁ',
  removeFile: 'ହଟାନ୍ତୁ: {0}',
  cancelFile: 'ବାତିଲ କରନ୍ତୁ: {0}',
  retryFile: 'ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ: {0}',
  filesAdded: '{0}ଟି ଫାଇଲ୍ ଯୋଡ଼ାଯାଇଛି',
  preparing: 'ପ୍ରକ୍ରିୟାକରଣ ଚାଲିଛି',
  queued: 'ପ୍ରସ୍ତୁତ',
  uploading: 'ଅପଲୋଡ୍ ହେଉଛି',
  uploaded: 'ଅପଲୋଡ୍ ହୋଇଛି',
  error: 'ଅପଲୋଡ୍ ବିଫଳ ହେଲା',
  canceled: 'ବାତିଲ ହୋଇଛି',
  type: 'ଏହି ପ୍ରକାରର ଫାଇଲ୍ ଅନୁମୋଦିତ ନୁହେଁ',
  tooSmall: 'ଫାଇଲ୍ ଅତି ଛୋଟ (ସର୍ବନିମ୍ନ {0})',
  tooLarge: 'ଫାଇଲ୍ ଅତି ବଡ଼ (ସର୍ବାଧିକ {0})',
  tooMany: 'ଅତ୍ୟଧିକ ଫାଇଲ୍ (ସର୍ବାଧିକ {0}ଟି)',
  upload: 'ଅପଲୋଡ୍ ବିଫଳ ହେଲା',
  remove: 'ହଟାଇହେଲା ନାହିଁ',
  previewFile: 'ପ୍ରିଭ୍ୟୁ କରନ୍ତୁ: {0}',
  downloadFile: 'ଡାଉନଲୋଡ୍ କରନ୍ତୁ: {0}',
  rejected: 'ଫାଇଲ୍ ପ୍ରତ୍ୟାଖ୍ୟାନ କରାଗଲା',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'ଦସ୍ତଖତ, ଖାଲି',
  signed: 'ଦସ୍ତଖତ, କରାଯାଇଛି',
  typeMode: 'ଆପଣଙ୍କ ନାମ ଲେଖନ୍ତୁ',
  typeLabel: 'ନାମ',
  clear: 'ଖାଲି କରନ୍ତୁ',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'ରଙ୍ଗ',
  dialog: 'ରଙ୍ଗ ଚୟନକାରୀ',
  area: 'ସାଚୁରେସନ୍ ଓ ଉଜ୍ଜ୍ୱଳତା',
  colors: 'ରଙ୍ଗଗୁଡ଼ିକ',
  recentColors: 'ସମ୍ପ୍ରତି ବ୍ୟବହୃତ ରଙ୍ଗ',
  noColor: 'କୌଣସି ରଙ୍ଗ ନାହିଁ',
  apply: 'ଲାଗୁ କରନ୍ତୁ',
  cancel: 'ବାତିଲ କରନ୍ତୁ',
  current: 'ବର୍ତ୍ତମାନର',
  previous: 'ପୂର୍ବର',
  clear: 'ଖାଲି କରନ୍ତୁ',
  hex: 'Hex',
  switchToSwatches: 'ରଙ୍ଗ ନମୁନା ଦେଖାନ୍ତୁ',
  switchToArea: 'ରଙ୍ଗ କ୍ଷେତ୍ର ଦେଖାନ୍ତୁ',
  saturation: 'ସାଚୁରେସନ୍',
  brightness: 'ଉଜ୍ଜ୍ୱଳତା',
  hue: 'ବର୍ଣ୍ଣାଭା',
  alpha: 'ଅସ୍ୱଚ୍ଛତା',
  format: 'ରଙ୍ଗ ଫର୍ମାଟ୍',
  solid: 'ଏକକ ରଙ୍ଗ',
  gradient: 'ଗ୍ରେଡିଏଣ୍ଟ୍',
  stop: 'ରଙ୍ଗ ଷ୍ଟପ୍ {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'ରଙ୍ଗ',
  saturation: 'ସାଚୁରେସନ୍',
  brightness: 'ଉଜ୍ଜ୍ୱଳତା',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'ବର୍ଣ୍ଣାଭା',
  alpha: 'ଅସ୍ୱଚ୍ଛତା',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ଖାଲି କରନ୍ତୁ',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'କୌଣସି ରଙ୍ଗ ନାହିଁ',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'ରଙ୍ଗଗୁଡ଼ିକ',
  noColor: 'କୌଣସି ରଙ୍ଗ ନାହିଁ',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'କଥାରୁ ପାଠ୍ୟ',
  start: 'ଶୁଣିବା ଆରମ୍ଭ କରନ୍ତୁ',
  stop: 'ଶୁଣିବା ବନ୍ଦ କରନ୍ତୁ',
  unsupported: 'ଏହି ବ୍ରାଉଜର୍‌ରେ କଥା ଚିହ୍ନଟ ସୁବିଧା ଉପଲବ୍ଧ ନାହିଁ',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'ଦାଖଲ କରନ୍ତୁ',
});
