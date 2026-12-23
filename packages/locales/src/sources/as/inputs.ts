// Assamese text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'ৰঙা'],
  [45, 'কমলা'],
  [70, 'হালধীয়া'],
  [100, 'হালধীয়া-সেউজীয়া'],
  [155, 'সেউজীয়া'],
  [190, 'ছায়ান'],
  [250, 'নীলা'],
  [285, 'বেঙুনীয়া'],
  [330, 'মেজেণ্টা'],
  [345, 'গোলপীয়া'],
  [361, 'ৰঙা'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'ৰঙা';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'স্বচ্ছ';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'অতি গাঢ় ' : l < 38 ? 'গাঢ় ' : l > 85 ? 'অতি পাতল ' : l > 65 ? 'পাতল ' : '';
  let name: string;
  if (l < 6) name = 'ক’লা';
  else if (l > 97) name = 'বগা';
  else if (s < 10) name = `${lightness}ধূসৰ`;
  else {
    const brown = (color.hue < 45 || color.hue >= 345) && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'ধূসৰ আভাযুক্ত ' : s > 85 ? 'উজ্জ্বল ' : ''}${brown ? 'মটীয়া' : hueName(color.hue)}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% অস্বচ্ছ` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'খালী কৰক',
  showPassword: 'পাছৱৰ্ড দেখুৱাওক',
  search: 'সন্ধান কৰক',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'খালী কৰক',
  incomplete: 'অনুগ্ৰহ কৰি মানটো সম্পূৰ্ণ কৰক।',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'বঢ়াওক',
  decrement: 'কমাওক',
  clear: 'খালী কৰক',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'সকলো {0}টা বৰ্ণ দিয়ক',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'মুঠ {1}টা তৰাৰ {0}টা',
  clear: 'ৰেটিং আঁতৰাওক',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'সৰ্বনিম্ন',
  end: 'সৰ্বোচ্চ',
  thumb: 'মান {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'ফাইল বাছনি কৰক বা ইয়ালৈ টানি আনি এৰক',
  uploadAll: 'আপল’ড কৰক',
  clearAll: 'খালী কৰক',
  removeFile: 'আঁতৰাওক: {0}',
  cancelFile: 'বাতিল কৰক: {0}',
  retryFile: 'পুনৰ চেষ্টা কৰক: {0}',
  filesAdded: '{0}টা ফাইল যোগ কৰা হ’ল',
  preparing: 'প্ৰক্ৰিয়া চলি আছে',
  queued: 'সাজু',
  uploading: 'আপল’ড হৈ আছে',
  uploaded: 'আপল’ড হ’ল',
  error: 'আপল’ড বিফল হ’ল',
  canceled: 'বাতিল কৰা হ’ল',
  type: 'এই প্ৰকাৰৰ ফাইলৰ অনুমতি নাই',
  tooSmall: '{0} তকৈ সৰু',
  tooLarge: '{0} তকৈ ডাঙৰ',
  tooMany: '{0}টাতকৈ বেছি ফাইল',
  upload: 'আপল’ড বিফল হ’ল',
  remove: 'আঁতৰাব পৰা নগ’ল',
  previewFile: 'পূৰ্বদৰ্শন কৰক: {0}',
  downloadFile: 'ডাউনল’ড কৰক: {0}',
  rejected: 'ফাইল প্ৰত্যাখ্যান কৰা হ’ল',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'স্বাক্ষৰ, খালী',
  signed: 'স্বাক্ষৰ, স্বাক্ষৰ কৰা হৈছে',
  typeMode: 'আপোনাৰ নাম টাইপ কৰক',
  typeLabel: 'নাম',
  clear: 'খালী কৰক',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'ৰং',
  dialog: 'ৰং বাছনিকৰ্তা',
  area: 'ৰঙৰ গাঢ়তা আৰু উজ্জ্বলতা',
  colors: 'ৰংসমূহ',
  recentColors: 'শেহতীয়া ৰংসমূহ',
  noColor: 'কোনো ৰং নাই',
  apply: 'প্ৰয়োগ কৰক',
  cancel: 'বাতিল কৰক',
  current: 'বৰ্তমানৰ',
  previous: 'পূৰ্বৱৰ্তী',
  clear: 'খালী কৰক',
  hex: 'হেক্স',
  switchToSwatches: 'ৰঙৰ নমুনা দেখুৱাওক',
  switchToArea: 'ৰঙৰ ক্ষেত্ৰ দেখুৱাওক',
  saturation: 'ৰঙৰ গাঢ়তা',
  brightness: 'উজ্জ্বলতা',
  hue: 'ৰঙৰ আভা',
  alpha: 'আলফা',
  format: 'ৰঙৰ ফৰ্মেট',
  solid: 'একক ৰং',
  gradient: 'গ্ৰেডিয়েণ্ট',
  stop: 'ৰঙৰ বিন্দু {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'ৰং',
  saturation: 'ৰঙৰ গাঢ়তা',
  brightness: 'উজ্জ্বলতা',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'ৰঙৰ আভা',
  alpha: 'আলফা',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'খালী কৰক',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'কোনো ৰং নাই',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'ৰংসমূহ',
  noColor: 'কোনো ৰং নাই',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'কথাৰ পৰা পাঠ',
  start: 'শুনিবলৈ আৰম্ভ কৰক',
  stop: 'শুনা বন্ধ কৰক',
  unsupported: 'এই ব্ৰাউজাৰত কথা চিনাক্তকৰণ সমৰ্থিত নহয়',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'দাখিল কৰক',
});
