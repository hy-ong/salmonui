// Amharic text of the @salmonui/inputs families. The plural form "one"
// covers 0 and 1, so it keeps the number.

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description, in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'ቀይ'],
  [45, 'ብርቱካናማ'],
  [70, 'ቢጫ'],
  [100, 'ቢጫማ አረንጓዴ'],
  [155, 'አረንጓዴ'],
  [190, 'ሲያን'],
  [250, 'ሰማያዊ'],
  [285, 'ሐምራዊ'],
  [330, 'ማጀንታ'],
  [345, 'ሮዝ'],
  [361, 'ቀይ'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'ቀይ';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'ብርሃን አሳላፊ';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'በጣም ጠቆር ያለ ' : l < 38 ? 'ጠቆር ያለ ' : l > 85 ? 'በጣም ፈካ ያለ ' : l > 65 ? 'ፈካ ያለ ' : '';
  let name: string;
  if (l < 6) name = 'ጥቁር';
  else if (l > 97) name = 'ነጭ';
  else if (s < 10) name = `${lightness}ግራጫ`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'ብርቱካናማ' || hue === 'ቀይ') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'ግራጫማ ' : s > 85 ? 'ደማቅ ' : ''}${brown ? 'ቡናማ' : hue}`;
  }
  return color.alpha < 1 ? `${name}፣ ${Math.round(color.alpha * 100)}% ብርሃን ከልካይ` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'አጽዳ',
  showPassword: 'የይለፍ ቃል አሳይ',
  search: 'ፈልግ',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'አጽዳ',
  incomplete: 'እባክዎ እሴቱን ሙሉ በሙሉ ያስገቡ።',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'ጨምር',
  decrement: 'ቀንስ',
  clear: 'አጽዳ',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: '{0} ቁምፊ ያስገቡ', other: 'ሁሉንም {0} ቁምፊዎች ያስገቡ' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: 'ከ{1} ኮከብ {0}', other: 'ከ{1} ኮከቦች {0}' },
  clear: 'ደረጃ አሰጣጥን አጽዳ',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'ዝቅተኛ',
  end: 'ከፍተኛ',
  thumb: 'እሴት {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'ፋይሎችን ያስሱ ወይም እዚህ ጎትተው ይጣሉ',
  uploadAll: 'ስቀል',
  clearAll: 'አጽዳ',
  removeFile: 'አስወግድ፦ {0}',
  cancelFile: 'አቋርጥ፦ {0}',
  retryFile: 'እንደገና ሞክር፦ {0}',
  filesAdded: { one: '{0} ፋይል ታክሏል', other: '{0} ፋይሎች ታክለዋል' },
  preparing: 'በሂደት ላይ',
  queued: 'ዝግጁ',
  uploading: 'በመስቀል ላይ',
  uploaded: 'ተሰቅሏል',
  error: 'መስቀል አልተሳካም',
  canceled: 'ተቋርጧል',
  type: 'የፋይሉ ዓይነት አይፈቀድም',
  tooSmall: 'ከ{0} ያነሰ',
  tooLarge: 'ከ{0} የበለጠ',
  tooMany: { one: 'ከ{0} ፋይል በላይ', other: 'ከ{0} ፋይሎች በላይ' },
  upload: 'መስቀል አልተሳካም',
  remove: 'ማስወገድ አልተሳካም',
  previewFile: 'ቅድመ እይታ፦ {0}',
  downloadFile: 'አውርድ፦ {0}',
  rejected: 'ፋይሉ ተቀባይነት አላገኘም',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'ፊርማ፣ ባዶ',
  signed: 'ፊርማ፣ ተፈርሟል',
  typeMode: 'ስምዎን ይተይቡ',
  typeLabel: 'ስም',
  clear: 'አጽዳ',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'ቀለም',
  dialog: 'ቀለም መራጭ',
  area: 'የቀለም ሙሌት እና ብሩህነት',
  colors: 'ቀለሞች',
  recentColors: 'የቅርብ ጊዜ ቀለሞች',
  noColor: 'ምንም ቀለም የለም',
  apply: 'ተግብር',
  cancel: 'ይቅር',
  current: 'አሁን ያለው',
  previous: 'ቀዳሚ',
  clear: 'አጽዳ',
  hex: 'ሄክስ',
  switchToSwatches: 'የቀለም ናሙናዎችን አሳይ',
  switchToArea: 'የቀለም መምረጫ ቦታን አሳይ',
  saturation: 'የቀለም ሙሌት',
  brightness: 'ብሩህነት',
  hue: 'የቀለም ዓይነት',
  alpha: 'አልፋ',
  format: 'የቀለም ቅርጸት',
  solid: 'ነጠላ ቀለም',
  gradient: 'ቀስ በቀስ የሚለወጥ ቀለም',
  stop: 'የቀለም ነጥብ {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'ቀለም',
  saturation: 'የቀለም ሙሌት',
  brightness: 'ብሩህነት',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'የቀለም ዓይነት',
  alpha: 'አልፋ',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'አጽዳ',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'ምንም ቀለም የለም',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'ቀለሞች',
  noColor: 'ምንም ቀለም የለም',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'ንግግር ወደ ጽሑፍ',
  start: 'ማዳመጥ ጀምር',
  stop: 'ማዳመጥ አቁም',
  unsupported: 'ንግግርን ለይቶ ማወቅ በዚህ አሳሽ ላይ አይደገፍም',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'አስገባ',
});
