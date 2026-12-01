// Cebuano text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'pula'],
  [45, 'kahel'],
  [70, 'dalag'],
  [100, 'dalag-lunhaw'],
  [155, 'lunhaw'],
  [190, 'cyan'],
  [250, 'asul'],
  [285, 'ube'],
  [330, 'magenta'],
  [345, 'rosas'],
  [361, 'pula'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'pula';

/** Shade words precede the color, joined with "nga". */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'tin-aw';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'ngitngit kaayo nga ' : l < 38 ? 'ngitngit nga ' : l > 85 ? 'hayag kaayo nga ' : l > 65 ? 'hayag nga ' : '';
  let name: string;
  if (l < 6) name = 'itom';
  else if (l > 97) name = 'puti';
  else if (s < 10) name = `${lightness}abuhon`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'kahel' || hue === 'pula') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'abuhon nga ' : s > 85 ? 'tingkad nga ' : ''}${brown ? 'kape' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% ang kalabo` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Hawani',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Hawani',
  incomplete: 'Palihug kompletoha ang bili.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Dugangi',
  decrement: 'Kunhoran',
  clear: 'Hawani',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Isulod ang tanang {0} ka karakter',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{0} sa {1} ka bituon',
  clear: 'Hawani ang rating',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Pinakagamay',
  end: 'Pinakadako',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Pangitaa o ihulog ang mga file',
  uploadAll: 'I-upload',
  clearAll: 'Hawani',
  removeFile: 'Tangtanga ang {0}',
  cancelFile: 'Kanselahon ang {0}',
  retryFile: 'Sulayi pag-usab ang {0}',
  filesAdded: '{0} ka file ang nadugang',
  queued: 'Andam',
  uploading: 'Nag-upload',
  uploaded: 'Na-upload',
  error: 'Napakyas ang pag-upload',
  canceled: 'Nakansela',
  type: 'Dili tugot ang klase sa file',
  tooSmall: 'Mas gamay kaysa {0}',
  tooLarge: 'Mas dako kaysa {0}',
  tooMany: 'Labaw sa {0} ka file',
  upload: 'Napakyas ang pag-upload',
  remove: 'Napakyas ang pagtangtang',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Pirma, walay sulod',
  signed: 'Pirma, napirmahan',
  typeMode: 'I-type ang imong ngalan',
  typeLabel: 'Ngalan',
  clear: 'Hawani',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Kolor',
  dialog: 'Tigpili sa kolor',
  area: 'Kadasig ug kahayag',
  colors: 'Mga kolor',
  recentColors: 'Bag-ong gigamit nga mga kolor',
  noColor: 'Walay kolor',
  apply: 'I-apply',
  cancel: 'Kanselahon',
  current: 'Karon',
  previous: 'Kaniadto',
  clear: 'Hawani',
  hex: 'Hex',
  switchToSwatches: 'Ipakita ang mga sampol',
  switchToArea: 'Ipakita ang luna sa kolor',
  saturation: 'Kadasig sa kolor',
  brightness: 'Kahayag',
  hue: 'Kolor',
  alpha: 'Alpha',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Kolor',
  saturation: 'Kadasig sa kolor',
  brightness: 'Kahayag',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Kolor',
  alpha: 'Alpha',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Hawani',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Walay kolor',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Mga kolor',
  noColor: 'Walay kolor',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Sulti ngadto sa teksto',
  start: 'Sugdi ang pagpaminaw',
  stop: 'Hunonga ang pagpaminaw',
  unsupported: 'Dili suportado niini nga browser ang pag-ila sa sulti',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Isumite',
});
