// Manipuri (Meitei, Bengali script) text of the @salmonui/inputs families. The
// `validation*` keys of every field are the `validation` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description in @salmonui/inputs (color.ts), in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'অঙাংবা'],
  [45, 'কোমলা মচু'],
  [70, 'য়েলো'],
  [100, 'য়েলো-অশংবা'],
  [155, 'অশংবা'],
  [190, 'চায়ান'],
  [250, 'ব্লু'],
  [285, 'পর্পল'],
  [330, 'মজেন্টা'],
  [345, 'থম্বাল মচু'],
  [361, 'অঙাংবা'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'অঙাংবা';

/**
 * A Manipuri description of a color ("অশংবা, মচু ঙানবা, অমুবা"): the
 * modifiers follow the color. Not exported: every named export of this file
 * is a catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'ট্রান্সপেরেন্ট';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ', য়াম্না অমুবা' : l < 38 ? ', অমুবা' : l > 85 ? ', য়াম্না অঙৌবা' : l > 65 ? ', অঙৌবা' : '';
  let name: string;
  if (l < 6) name = 'অমুবা';
  else if (l > 97) name = 'অঙৌবা';
  else if (s < 10) name = `গ্রে${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'কোমলা মচু' || hue === 'অঙাংবা') && l < 38 && s < 85;
    name = `${brown ? 'ব্রাউন' : hue}${s < 35 ? ', গ্রে য়াওবা' : s > 85 ? ', মচু ঙানবা' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, ওপাসিটি ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'শেংদোকপা',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'শেংদোকপা',
  incomplete: 'মমল মপুং ফানা ইবিয়ু।',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'হেনগৎহনবা',
  decrement: 'হন্থহনবা',
  clear: 'শেংদোকপা',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'ময়েক {0} পুম্নমক ইবিয়ু',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'থৱানমিচাক {0}/{1}',
  clear: 'রেটিং শেংদোকপা',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'খ্বাইদগী হন্থবা',
  end: 'খ্বাইদগী হেনবা',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'ফাইল থিবা নত্রগা মফম অসিদা থাদোকপা',
  uploadAll: 'অপলোড তৌবা',
  clearAll: 'শেংদোকপা',
  removeFile: '{0} লৌথোকপা',
  cancelFile: 'কেন্সেল তৌবা: {0}',
  retryFile: 'অমুক হন্না হোৎনবা: {0}',
  filesAdded: 'হাপচিনখ্রবা ফাইল: {0}',
  queued: 'শেমগৎখ্রে',
  uploading: 'অপলোড তৌরি',
  uploaded: 'অপলোড তৌখ্রে',
  error: 'অপলোড মায় পাক্ত্রে',
  canceled: 'কেন্সেল তৌখ্রে',
  type: 'ফাইলগী মখল অসি য়াদে',
  tooSmall: 'খ্বাইদগী হন্থবা চাং: {0}',
  tooLarge: 'খ্বাইদগী হেনবা চাং: {0}',
  tooMany: 'ফাইল খ্বাইদগী হেনবদা: {0}',
  upload: 'অপলোড মায় পাক্ত্রে',
  remove: 'লৌথোকপা মায় পাক্ত্রে',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'সাইন, অহাংবা',
  signed: 'সাইন, সাইন তৌখ্রে',
  typeMode: 'নখোয়গী মমিং টাইপ তৌবা',
  typeLabel: 'মমিং',
  clear: 'শেংদোকপা',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'মচু',
  dialog: 'মচু খনবা',
  area: 'সেচুরেসন অমসুং মঙাল',
  colors: 'মচুশিং',
  recentColors: 'অনৌবা মচুশিং',
  noColor: 'মচু লৈতে',
  apply: 'শীজিন্নবা',
  cancel: 'কেন্সেল তৌবা',
  current: 'হৌজিক্কী',
  previous: 'মমাংগী',
  clear: 'শেংদোকপা',
  hex: 'হেক্স',
  switchToSwatches: 'মচুগী খুদম উৎপা',
  switchToArea: 'মচুগী মফম উৎপা',
  saturation: 'সেচুরেসন',
  brightness: 'মঙাল',
  hue: 'হিউ',
  alpha: 'অল্ফা',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'মচু',
  saturation: 'সেচুরেসন',
  brightness: 'মঙাল',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'হিউ',
  alpha: 'অল্ফা',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'শেংদোকপা',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'মচু লৈতে',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'মচুশিং',
  noColor: 'মচু লৈতে',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'ৱা ঙাংবদগী টেক্সট',
  start: 'তাবা হৌবা',
  stop: 'তাবা লেপহনবা',
  unsupported: 'ব্রাউজর অসিদা ৱা ঙাংবা খঙবা য়াদে',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'থাবা',
});
