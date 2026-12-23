// Kazakh (Arabic script, as written in China) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read. */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'قىزىل'],
  [45, 'قىزعىلت سارى'],
  [70, 'سارى'],
  [100, 'سارعىش جاسىل'],
  [155, 'جاسىل'],
  [190, 'كوگىلدىر'],
  [250, 'كوك'],
  [285, 'كۇلگىن'],
  [330, 'قىزىل كۇلگىن'],
  [345, 'قىزعىلت'],
  [361, 'قىزىل'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'قىزىل';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'ٴمولدىر';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'وتە قويۋ ' : l < 38 ? 'قويۋ ' : l > 85 ? 'وتە اشىق ' : l > 65 ? 'اشىق ' : '';
  let name: string;
  if (l < 6) name = 'قارا';
  else if (l > 97) name = 'اق';
  else if (s < 10) name = `${lightness}سۇر`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'قىزعىلت سارى' || hue === 'قىزىل') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'سۇرعىلت ' : s > 85 ? 'جارقىن ' : ''}${brown ? 'قوڭىر' : hue}`;
  }
  return color.alpha < 1 ? `${name}، مولدىرسىزدىگى ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'تازالاۋ',
  showPassword: 'قۇپيا سٶزدٸ كٶرسەتۋ',
  search: 'ىزدەۋ',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'تازالاۋ',
  incomplete: 'ٴماندى تولىق ەنگىزىڭىز.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'ارتتىرۋ',
  decrement: 'ازايتۋ',
  clear: 'تازالاۋ',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'بارلىق تاڭبانى ەنگىزىڭىز (بارلىعى {0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{1} جۇلدىزدىڭ {0} جۇلدىزى',
  clear: 'باعانى تازالاۋ',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'مينيمۋم',
  end: 'ماكسيمۋم',
  thumb: '{0}-ٴمان',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'فايلداردى تاڭداڭىز نەمەسە وسى جەرگە سۇيرەڭىز',
  uploadAll: 'جۇكتەپ سالۋ',
  clearAll: 'تازالاۋ',
  removeFile: 'الىپ تاستاۋ: {0}',
  cancelFile: 'باس تارتۋ: {0}',
  retryFile: 'قايتالاپ كورۋ: {0}',
  filesAdded: '{0} فايل قوسىلدى',
  preparing: 'وڭدەلۋدە',
  queued: 'دايىن',
  uploading: 'جۇكتەپ سالىنۋدا',
  uploaded: 'جۇكتەپ سالىندى',
  error: 'جۇكتەپ سالۋ مۇمكىن بولمادى',
  canceled: 'باس تارتىلدى',
  type: 'فايلدىڭ بۇل تۇرىنە رۇقسات جوق',
  tooSmall: 'فايل تىم كىشكەنتاي (ەڭ كىشى ولشەمى: {0})',
  tooLarge: 'فايل تىم ۇلكەن (ەڭ ۇلكەن ولشەمى: {0})',
  tooMany: 'فايلدار تىم كوپ (ەڭ كوبى: {0})',
  upload: 'جۇكتەپ سالۋ مۇمكىن بولمادى',
  remove: 'الىپ تاستاۋ مۇمكىن بولمادى',
  previewFile: 'الدىن الا قاراۋ: {0}',
  downloadFile: 'جۇكتەپ الۋ: {0}',
  rejected: 'فايل قابىلدانبادى',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'قولتاڭبا، بوس',
  signed: 'قولتاڭبا، قول قويىلعان',
  typeMode: 'اتىڭىزدى تەرىڭىز',
  typeLabel: 'اتى',
  clear: 'تازالاۋ',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'ٴتۇس',
  dialog: 'ٴتۇس تاڭداعىش',
  area: 'قانىقتىق جانە جارىقتىق',
  colors: 'تۇستەر',
  recentColors: 'سوڭعى قولدانىلعان تۇستەر',
  noColor: 'ٴتۇسسىز',
  apply: 'قولدانۋ',
  cancel: 'باس تارتۋ',
  current: 'اعىمداعى',
  previous: 'الدىڭعى',
  clear: 'تازالاۋ',
  hex: 'Hex',
  switchToSwatches: 'ٴتۇس ۇلگىلەرىن كورسەتۋ',
  switchToArea: 'ٴتۇس ايماعىن كورسەتۋ',
  saturation: 'قانىقتىق',
  brightness: 'جارىقتىق',
  hue: 'رەڭك',
  alpha: 'الفا',
  format: 'ٴتۇس ٴپىشىمى',
  solid: 'ٴبىرتۇستى',
  gradient: 'گراديەنت',
  stop: '{0}-ٴتۇس نۇكتەسى',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'ٴتۇس',
  saturation: 'قانىقتىق',
  brightness: 'جارىقتىق',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'رەڭك',
  alpha: 'الفا',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'تازالاۋ',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'ٴتۇسسىز',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'تۇستەر',
  noColor: 'ٴتۇسسىز',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'سويلەۋدى ماتىنگە اينالدىرۋ',
  start: 'تىڭداۋدى باستاۋ',
  stop: 'تىڭداۋدى توقتاتۋ',
  unsupported: 'بۇل براۋزەردە سويلەۋدى تانۋ مۇمكىندىگى جوق',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'جىبەرۋ',
});
