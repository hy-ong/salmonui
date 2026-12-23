// Bengali text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'লাল'],
  [45, 'কমলা'],
  [70, 'হলুদ'],
  [100, 'হলদে সবুজ'],
  [155, 'সবুজ'],
  [190, 'সায়ান'],
  [250, 'নীল'],
  [285, 'বেগুনি'],
  [330, 'ম্যাজেন্টা'],
  [345, 'গোলাপি'],
  [361, 'লাল'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'লাল';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'স্বচ্ছ';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'খুব গাঢ় ' : l < 38 ? 'গাঢ় ' : l > 85 ? 'খুব হালকা ' : l > 65 ? 'হালকা ' : '';
  let name: string;
  if (l < 6) name = 'কালো';
  else if (l > 97) name = 'সাদা';
  else if (s < 10) name = `${lightness}ধূসর`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'কমলা' || hue === 'লাল') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'ধূসরাভ ' : s > 85 ? 'উজ্জ্বল ' : ''}${brown ? 'বাদামি' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% অস্বচ্ছ` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'খালি করুন',
  showPassword: 'পাসওয়ার্ড দেখান',
  search: 'খুঁজুন',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'খালি করুন',
  incomplete: 'অনুগ্রহ করে মানটি সম্পূর্ণ করুন।',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'বাড়ান',
  decrement: 'কমান',
  clear: 'খালি করুন',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'মোট {0}টি অক্ষরের সবগুলো লিখুন',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{1}টি তারার মধ্যে {0}টি',
  clear: 'রেটিং মুছুন',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'সর্বনিম্ন',
  end: 'সর্বোচ্চ',
  thumb: 'মান {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'ফাইল বেছে নিন বা টেনে এনে ছাড়ুন',
  uploadAll: 'আপলোড করুন',
  clearAll: 'খালি করুন',
  removeFile: '{0} সরান',
  cancelFile: 'বাতিল করুন: {0}',
  retryFile: 'আবার চেষ্টা করুন: {0}',
  filesAdded: '{0}টি ফাইল যোগ করা হয়েছে',
  preparing: 'প্রক্রিয়া চলছে',
  queued: 'প্রস্তুত',
  uploading: 'আপলোড হচ্ছে',
  uploaded: 'আপলোড হয়েছে',
  error: 'আপলোড ব্যর্থ হয়েছে',
  canceled: 'বাতিল হয়েছে',
  type: 'এই ধরনের ফাইল অনুমোদিত নয়',
  tooSmall: 'আকার {0} থেকে ছোট',
  tooLarge: 'আকার {0} থেকে বড়',
  tooMany: '{0}টির বেশি ফাইল',
  upload: 'আপলোড ব্যর্থ হয়েছে',
  remove: 'সরানো যায়নি',
  previewFile: 'প্রিভিউ করুন: {0}',
  downloadFile: 'ডাউনলোড করুন: {0}',
  rejected: 'ফাইল প্রত্যাখ্যান করা হয়েছে',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'স্বাক্ষর, খালি',
  signed: 'স্বাক্ষর, স্বাক্ষরিত',
  typeMode: 'আপনার নাম টাইপ করুন',
  typeLabel: 'নাম',
  clear: 'খালি করুন',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'রং',
  dialog: 'রং নির্বাচক',
  area: 'স্যাচুরেশন ও উজ্জ্বলতা',
  colors: 'রং',
  recentColors: 'সাম্প্রতিক রং',
  noColor: 'কোনো রং নেই',
  apply: 'প্রয়োগ করুন',
  cancel: 'বাতিল করুন',
  current: 'বর্তমান',
  previous: 'আগের',
  clear: 'খালি করুন',
  hex: 'হেক্স',
  switchToSwatches: 'রঙের নমুনা দেখান',
  switchToArea: 'রং নির্বাচনের এলাকা দেখান',
  saturation: 'স্যাচুরেশন',
  brightness: 'উজ্জ্বলতা',
  hue: 'হিউ',
  alpha: 'আলফা',
  format: 'রঙের ফরম্যাট',
  solid: 'একরঙা',
  gradient: 'গ্রেডিয়েন্ট',
  stop: 'রঙের বিন্দু {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'রং',
  saturation: 'স্যাচুরেশন',
  brightness: 'উজ্জ্বলতা',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'হিউ',
  alpha: 'আলফা',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'খালি করুন',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'কোনো রং নেই',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'রং',
  noColor: 'কোনো রং নেই',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'কথা থেকে টেক্সট',
  start: 'শোনা শুরু করুন',
  stop: 'শোনা বন্ধ করুন',
  unsupported: 'এই ব্রাউজারে কথা শনাক্ত করার সুবিধা নেই',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'জমা দিন',
});
