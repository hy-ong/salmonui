// Tigrinya text of the @salmonui/inputs families. The plural form "one"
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
  [15, 'ቀይሕ'],
  [45, 'ብርቱኳናዊ'],
  [70, 'ብጫ'],
  [100, 'ብጫዊ ቀጠልያ'],
  [155, 'ቀጠልያ'],
  [190, 'ሳያን'],
  [250, 'ሰማያዊ'],
  [285, 'ወይናይ'],
  [330, 'ማጀንታ'],
  [345, 'ሮዛ'],
  [361, 'ቀይሕ'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'ቀይሕ';

/** A Tigrinya description of a color for `aria-valuetext` and swatch names. */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'ግሉጽ';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'ኣዝዩ ዕሙቕ ' : l < 38 ? 'ዕሙቕ ' : l > 85 ? 'ኣዝዩ ፈኲስ ' : l > 65 ? 'ፈኲስ ' : '';
  let name: string;
  if (l < 6) name = 'ጸሊም';
  else if (l > 97) name = 'ጻዕዳ';
  else if (s < 10) name = `${lightness}ሓሙኽሽቲ`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'ብርቱኳናዊ' || hue === 'ቀይሕ') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'ሓሙኽሽታዊ ' : s > 85 ? 'ብሩህ ' : ''}${brown ? 'ቡናዊ' : hue}`;
  }
  return color.alpha < 1 ? `${name}፣ ዘይግሉጽነት ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ምጽራይ',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ምጽራይ',
  incomplete: 'በጃኹም ነቲ ዋጋ ምሉእ ግበሩዎ።',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'ምውሳኽ',
  decrement: 'ምጉዳል',
  clear: 'ምጽራይ',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'ኩሉ {0} ፊደል ኣእትዉ', other: 'ኩሎም {0} ፊደላት ኣእትዉ' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0} ካብ {1} ኮኾብ', other: '{0} ካብ {1} ኮኾባት' },
  clear: 'ገምጋም ምጽራይ',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'ዝተሓተ',
  end: 'ዝለዓለ',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'ፋይላት ምድላይ ወይ ናብዚ ምድርባይ',
  uploadAll: 'ምጽዓን',
  clearAll: 'ምጽራይ',
  removeFile: 'ምእላይ፦ {0}',
  cancelFile: 'ምስራዝ፦ {0}',
  retryFile: 'እንደገና ምፍታን፦ {0}',
  filesAdded: { one: '{0} ፋይል ተወሲኹ', other: '{0} ፋይላት ተወሲኾም' },
  queued: 'ድሉው',
  uploading: 'ይጽዓን ኣሎ',
  uploaded: 'ተጻዒኑ',
  error: 'ምጽዓን ፈሺሉ',
  canceled: 'ተሰሪዙ',
  type: 'ዓይነት ፋይል ኣይፍቀድን',
  tooSmall: 'ካብ {0} ይንእስ',
  tooLarge: 'ካብ {0} ይዓቢ',
  tooMany: { one: 'ካብ {0} ፋይል ይበዝሕ', other: 'ካብ {0} ፋይላት ይበዝሕ' },
  upload: 'ምጽዓን ፈሺሉ',
  remove: 'ምእላይ ፈሺሉ',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'ፌርማ፣ ባዶ',
  signed: 'ፌርማ፣ ተፈሪሙ',
  typeMode: 'ስምኩም ጽሓፉ',
  typeLabel: 'ስም',
  clear: 'ምጽራይ',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'ሕብሪ',
  dialog: 'መምረጺ ሕብሪ',
  area: 'ጽግበትን ብሩህነትን',
  colors: 'ሕብርታት',
  recentColors: 'ቀረባ ግዜ ዝተጠቐምኩምሎም ሕብርታት',
  noColor: 'ሕብሪ የለን',
  apply: 'ምትግባር',
  cancel: 'ምስራዝ',
  current: 'ሕጂ ዘሎ',
  previous: 'ዝሓለፈ',
  clear: 'ምጽራይ',
  hex: 'Hex',
  switchToSwatches: 'ናሙናታት ሕብሪ ምርኣይ',
  switchToArea: 'ቦታ ሕብሪ ምርኣይ',
  saturation: 'ጽግበት ሕብሪ',
  brightness: 'ብሩህነት',
  hue: 'ዓይነት ሕብሪ',
  alpha: 'ኣልፋ',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'ሕብሪ',
  saturation: 'ጽግበት ሕብሪ',
  brightness: 'ብሩህነት',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'ዓይነት ሕብሪ',
  alpha: 'ኣልፋ',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ምጽራይ',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'ሕብሪ የለን',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'ሕብርታት',
  noColor: 'ሕብሪ የለን',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'ድምጺ ናብ ጽሑፍ',
  start: 'ምስማዕ ምጅማር',
  stop: 'ምስማዕ ደው ምባል',
  unsupported: 'ኣብዚ ብራውዘር ምልላይ ድምጺ ኣይድገፍን',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'ምልኣኽ',
});
