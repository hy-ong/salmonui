// Burmese text of the @salmonui/inputs families.

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description, in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'အနီရောင်'],
  [45, 'လိမ္မော်ရောင်'],
  [70, 'အဝါရောင်'],
  [100, 'အဝါစိမ်းရောင်'],
  [155, 'အစိမ်းရောင်'],
  [190, 'စိမ်းပြာရောင်'],
  [250, 'အပြာရောင်'],
  [285, 'ခရမ်းရောင်'],
  [330, 'ပန်းခရမ်းရောင်'],
  [345, 'ပန်းရောင်'],
  [361, 'အနီရောင်'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'အနီရောင်';

/** Verb stems describe the color: "ပြီး" joins them and "သော" puts them before the name. */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'ဖောက်ထွင်းမြင်ရသော အရောင်';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'အလွန်ရင့်' : l < 38 ? 'ရင့်' : l > 85 ? 'အလွန်ဖျော့' : l > 65 ? 'ဖျော့' : '';
  const describe = (name: string, ...stems: readonly string[]): string => {
    const used = stems.filter(Boolean);
    return used.length ? `${used.join('ပြီး ')}သော ${name}` : name;
  };
  let name: string;
  if (l < 6) name = 'အနက်ရောင်';
  else if (l > 97) name = 'အဖြူရောင်';
  else if (s < 10) name = describe('မီးခိုးရောင်', lightness);
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'လိမ္မော်ရောင်' || hue === 'အနီရောင်') && l < 38 && s < 85;
    name = describe(brown ? 'အညိုရောင်' : hue, lightness, s < 35 ? 'မီးခိုးရောင်သန်း' : s > 85 ? 'တောက်ပ' : '');
  }
  return color.alpha < 1 ? `${name}၊ အလင်းပိတ်နှုန်း ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ရှင်းရန်',
  showPassword: 'စကားဝှက်ကို ပြရန်',
  search: 'ရှာရန်',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ရှင်းရန်',
  incomplete: 'တန်ဖိုးကို ပြည့်စုံအောင် ဖြည့်ပါ။',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'တိုးရန်',
  decrement: 'လျှော့ရန်',
  clear: 'ရှင်းရန်',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'စာလုံး {0} လုံးစလုံး ထည့်ပါ',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'ကြယ် {1} ပွင့်အနက် {0} ပွင့်',
  clear: 'အဆင့်သတ်မှတ်ချက် ရှင်းရန်',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'အနည်းဆုံး',
  end: 'အများဆုံး',
  thumb: 'တန်ဖိုး {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'ဖိုင်များကို ရွေးပါ သို့မဟုတ် ဤနေရာသို့ ဖိဆွဲချပါ',
  uploadAll: 'အပ်လုဒ်လုပ်ရန်',
  clearAll: 'ရှင်းရန်',
  removeFile: 'ဖယ်ရှားရန်: {0}',
  cancelFile: 'ပယ်ဖျက်ရန်: {0}',
  retryFile: 'ထပ်စမ်းရန်: {0}',
  filesAdded: 'ဖိုင် {0} ခု ထည့်ပြီးပါပြီ',
  preparing: 'လုပ်ဆောင်နေသည်',
  queued: 'အသင့်ဖြစ်ပါပြီ',
  uploading: 'အပ်လုဒ်လုပ်နေသည်',
  uploaded: 'အပ်လုဒ်လုပ်ပြီးပါပြီ',
  error: 'အပ်လုဒ်လုပ်၍မရပါ',
  canceled: 'ပယ်ဖျက်ပြီးပါပြီ',
  type: 'ဤဖိုင်အမျိုးအစားကို ခွင့်မပြုပါ',
  tooSmall: '{0} ထက် ငယ်နေသည်',
  tooLarge: '{0} ထက် ကြီးနေသည်',
  tooMany: 'ဖိုင် {0} ခုထက် ပိုနေသည်',
  upload: 'အပ်လုဒ်လုပ်၍မရပါ',
  remove: 'ဖယ်ရှား၍မရပါ',
  previewFile: 'အစမ်းကြည့်ရန်: {0}',
  downloadFile: 'ဒေါင်းလုဒ်လုပ်ရန်: {0}',
  rejected: 'ဖိုင်ကို လက်မခံပါ',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'လက်မှတ်၊ မထိုးရသေးပါ',
  signed: 'လက်မှတ်၊ ထိုးပြီးပါပြီ',
  typeMode: 'သင့်အမည်ကို ရိုက်ထည့်ပါ',
  typeLabel: 'အမည်',
  clear: 'ရှင်းရန်',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'အရောင်',
  dialog: 'အရောင်ရွေးကိရိယာ',
  area: 'အရောင်ပြည့်ဝမှုနှင့် အလင်းအမှောင်',
  colors: 'အရောင်များ',
  recentColors: 'မကြာသေးမီက သုံးထားသော အရောင်များ',
  noColor: 'အရောင်မရှိ',
  apply: 'အသုံးပြုရန်',
  cancel: 'မလုပ်တော့ပါ',
  current: 'လက်ရှိ',
  previous: 'ယခင်',
  clear: 'ရှင်းရန်',
  hex: 'Hex',
  switchToSwatches: 'အရောင်နမူနာများ ပြရန်',
  switchToArea: 'အရောင်ရွေးသည့်နေရာ ပြရန်',
  saturation: 'အရောင်ပြည့်ဝမှု',
  brightness: 'အလင်းအမှောင်',
  hue: 'အရောင်အသွေး',
  alpha: 'အလင်းပိတ်နှုန်း',
  format: 'အရောင်ဖော်မတ်',
  solid: 'တစ်ရောင်တည်း',
  gradient: 'အရောင်စပ်ကူးပြောင်းမှု',
  stop: 'အရောင်မှတ် {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'အရောင်',
  saturation: 'အရောင်ပြည့်ဝမှု',
  brightness: 'အလင်းအမှောင်',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'အရောင်အသွေး',
  alpha: 'အလင်းပိတ်နှုန်း',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ရှင်းရန်',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'အရောင်မရှိ',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'အရောင်များ',
  noColor: 'အရောင်မရှိ',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'အသံမှ စာသားသို့ ပြောင်းခြင်း',
  start: 'စတင် နားထောင်ရန်',
  stop: 'နားထောင်ခြင်း ရပ်ရန်',
  unsupported: 'ဤဘရောင်ဇာတွင် အသံမှတ်သားသိရှိမှုကို အသုံးပြု၍မရပါ',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'တင်သွင်းရန်',
});
