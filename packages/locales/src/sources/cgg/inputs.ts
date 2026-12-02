// Chiga (Rukiga) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Color words agree with "erangi" (class 9); adjectives follow the noun.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'etukura'],
  [45, 'ya kacungwa'],
  [70, 'ya kyenju'],
  [100, 'ebisi ya kyenju'],
  [155, 'ebisi'],
  [190, 'ya bururu ebisi'],
  [250, 'ya bururu'],
  [285, 'ya purupuru'],
  [330, 'ya mujenta'],
  [345, 'ya pinka'],
  [361, 'etukura'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'etukura';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'erikureebwamu';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' eyiragura munonga' : l < 38 ? ' eyiragura' : l > 85 ? ' enjeru munonga' : l > 65 ? ' enjeru' : '';
  let name: string;
  if (l < 6) name = 'eyiragura';
  else if (l > 97) name = 'enjeru';
  else if (s < 10) name = `y’eiju${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'ya kacungwa' || hue === 'etukura') && l < 38 && s < 85;
    name = `${brown ? 'y’ekitaka' : hue}${s < 35 ? ' ey’eiju' : s > 85 ? ' erikwaka' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, obutarikureebwamu ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Siimuura',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Siimuura',
  incomplete: 'Hikiriza omuhendo gwona.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Yongyera',
  decrement: 'Kyendeeza',
  clear: 'Siimuura',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Teekamu enyuguta zona: {0}', other: 'Teekamu enyuguta zona: {0}' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: 'Enyonyozi: {0} / {1}', other: 'Enyonyozi: {0} / {1}' },
  clear: 'Siimuura okugereka',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Ahansi munonga',
  end: 'Ahaiguru munonga',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Toorana fayiro nari ozireete hanu',
  uploadAll: 'Tuma',
  clearAll: 'Siimuura',
  removeFile: 'Ihaho: {0}',
  cancelFile: 'Sazamu: {0}',
  retryFile: 'Ongera ogyezeho: {0}',
  filesAdded: { one: 'Fayiro ezongyeirweho: {0}', other: 'Fayiro ezongyeirweho: {0}' },
  queued: 'Neetebeekanisiibwe',
  uploading: 'Nikitumwa',
  uploaded: 'Kitumirwe',
  error: 'Okutuma kwangire',
  canceled: 'Kisaziirweho',
  type: 'Ekika kya fayiro egi tikikwikirizibwa',
  tooSmall: 'Fayiro ni nkye (ahansi: {0})',
  tooLarge: 'Fayiro ni nkuru (ahaiguru: {0})',
  tooMany: { one: 'Fayiro ni nyingi (ahaiguru: {0})', other: 'Fayiro ni nyingi (ahaiguru: {0})' },
  upload: 'Okutuma kwangire',
  remove: 'Okwihaho kwangire',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Omukono, tihariho kintu',
  signed: 'Omukono, guteirweho',
  typeMode: 'Handiika eiziina ryawe',
  typeLabel: 'Eiziina',
  clear: 'Siimuura',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Erangi',
  dialog: 'Okutoorana erangi',
  area: 'Obwingi bw’erangi n’okwaka',
  colors: 'Erangi',
  recentColors: 'Erangi ezikozesiibwe hati',
  noColor: 'Tihariho rangi',
  apply: 'Kozesa',
  cancel: 'Sazamu',
  current: 'Eriho hati',
  previous: 'Eyabanza',
  clear: 'Siimuura',
  hex: 'HEX',
  switchToSwatches: 'Yoreka erangi ezitebeekanisiibwe',
  switchToArea: 'Yoreka ekiikaro ky’erangi',
  saturation: 'Obwingi bw’erangi',
  brightness: 'Okwaka',
  hue: 'Erangi',
  alpha: 'Obutarikureebwamu',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Erangi',
  saturation: 'Obwingi bw’erangi',
  brightness: 'Okwaka',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Erangi',
  alpha: 'Obutarikureebwamu',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Siimuura',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Tihariho rangi',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Erangi',
  noColor: 'Tihariho rangi',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Kuhindura eiraka kuba ebigambo',
  start: 'Tandika kuhuriiriza',
  stop: 'Yemeza okuhuriiriza',
  unsupported: 'Okumanya eiraka tikirikukora omu browser egi',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Tuma',
});
