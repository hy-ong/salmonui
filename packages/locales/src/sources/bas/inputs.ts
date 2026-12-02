// Basaa (Ɓàsàa) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read. */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Descriptive color names ("bɔŋ i ..." = color of ...); the modifiers follow the color.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'kɔ̀ɔ̀'],
  [45, 'bɔŋ i kɔ̀ɔ̀ ni yɛlɛ'],
  [70, 'yɛlɛ'],
  [100, 'bɔŋ i yɛlɛ ni bikay'],
  [155, 'bɔŋ i bikay'],
  [190, 'bɔŋ i malep'],
  [250, 'bɔŋ i ŋgii'],
  [285, 'bɔŋ i ŋgii ni kɔ̀ɔ̀'],
  [330, 'bɔŋ i kɔ̀ɔ̀ ni ŋgii'],
  [345, 'kɔ̀ɔ̀ i pubi'],
  [361, 'kɔ̀ɔ̀'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'kɔ̀ɔ̀';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'tɔ bɔŋ';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' i hìndì ŋgandak' : l < 38 ? ' i hìndì' : l > 85 ? ' i pubi ŋgandak' : l > 65 ? ' i pubi' : '';
  let name: string;
  if (l < 6) name = 'hìndì';
  else if (l > 97) name = 'pubi';
  else if (s < 10) name = `bɔŋ i libu${lightness}`;
  else {
    // Hue ranges below 45 and from 345 are orange and red.
    const brown = (color.hue < 45 || color.hue >= 345) && l < 38 && s < 85;
    name = `${brown ? 'bɔŋ i bise' : hueName(color.hue)}${s < 35 ? ' i libu' : s > 85 ? ' i ŋgui' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, ŋgui ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Pubus',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Pubus',
  incomplete: 'Mal tila ntel.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Kɔndɛ',
  decrement: 'Tihɛs',
  clear: 'Pubus',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Tila bitilga gwɔbisɛ: {0}',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Minyɔdi: {0} / {1}',
  clear: 'Pubus minyɔdi',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Isi',
  end: 'Ŋgii',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Yeŋ bikaat tɔlɛ tee bɔ hana',
  uploadAll: 'Bɛdɛs',
  clearAll: 'Pubus',
  removeFile: 'Heya: {0}',
  cancelFile: 'Ŋwas: {0}',
  retryFile: 'Nɔɔdɛ ki: {0}',
  filesAdded: 'Bikaat bi ŋkɔndɛ: {0}',
  queued: 'I nyɛ̂n',
  uploading: 'I mbɛdɛs…',
  uploaded: 'I mbɛdɛhɛ',
  error: 'Bɛdɛs i nkɔ̀la bē',
  canceled: 'I ŋŋwas',
  type: 'Ŋgaŋ kaat ini i neebana bē',
  tooSmall: 'I yé isi {0}',
  tooLarge: 'I yé ŋgii {0}',
  tooMany: 'Bikaat bi nlɔ̀ɔ̀ {0}',
  upload: 'Bɛdɛs i nkɔ̀la bē',
  remove: 'Heya i nkɔ̀la bē',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Liyimbne li jôl, tɔ jam',
  signed: 'Liyimbne li jôl, i ntilba',
  typeMode: 'Tila jôl joŋ',
  typeLabel: 'Jôl',
  clear: 'Pubus',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Bɔŋ',
  dialog: 'Pɔhɔl bɔŋ',
  area: 'Ŋgui i bɔŋ ni mapubi',
  colors: 'Mabɔŋ',
  recentColors: 'Mabɔŋ ma ŋgɛŋ ini',
  noColor: 'Tɔ bɔŋ',
  apply: 'Gwelel',
  cancel: 'Ŋwas',
  current: 'Ini',
  previous: 'I ntagbɛ',
  clear: 'Pubus',
  hex: 'Hex',
  switchToSwatches: 'Ɛba mabɔŋ',
  switchToArea: 'Ɛba hɔma i bɔŋ',
  saturation: 'Ŋgui i bɔŋ',
  brightness: 'Mapubi',
  hue: 'Bɔŋ',
  alpha: 'Ŋkɛ̀ i tɛhɛ',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Bɔŋ',
  saturation: 'Ŋgui i bɔŋ',
  brightness: 'Mapubi',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Bɔŋ',
  alpha: 'Ŋkɛ̀ i tɛhɛ',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Pubus',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Tɔ bɔŋ',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Mabɔŋ',
  noColor: 'Tɔ bɔŋ',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Pɔt, i tila',
  start: 'Bɔdɔl emble',
  stop: 'Telep emble',
  unsupported: 'Yi mapɔ̂t i ta bē i navigatɛr ini',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Om',
});
