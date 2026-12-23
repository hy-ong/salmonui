// Akan (Twi) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read. */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'kɔkɔɔ'],
  [45, 'akutu ahosuo'],
  [70, 'akokɔsradeɛ'],
  [100, 'akokɔsradeɛ a ayɛ sɛ ahabammono'],
  [155, 'ahabammono'],
  [190, 'sayan'],
  [250, 'bruu'],
  [285, 'beredum'],
  [330, 'magyenta'],
  [345, 'penke'],
  [361, 'kɔkɔɔ'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'kɔkɔɔ';

// Akan puts the qualities after the color, joined by "na".
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'wotumi hunu mu';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'a aduru sum paa' : l < 38 ? 'a aduru sum' : l > 85 ? 'a ani ahoa paa' : l > 65 ? 'a ani ahoa' : '';
  const join = (name: string, ...parts: readonly string[]): string => [name, ...parts.filter(Boolean)].join(' ');
  let name: string;
  if (l < 6) name = 'tuntum';
  else if (l > 97) name = 'fitaa';
  else if (s < 10) name = join('nsonso', lightness);
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'akutu ahosuo' || hue === 'kɔkɔɔ') && l < 38 && s < 85;
    const vividness = s < 35 ? 'a ayɛ sɛ nsonso' : s > 85 ? 'a ɛhyerɛn' : '';
    name = join(brown ? 'kookoo ahosuo' : hue, vividness, vividness && lightness ? lightness.replace(/^a /, 'na ') : lightness);
  }
  return color.alpha < 1 ? `${name}, ɛkata so ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Yi firi mu',
  showPassword: 'Kyerɛ twa-mu-asɛm',
  search: 'Hwehwɛ',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Yi firi mu',
  incomplete: 'Yɛsrɛ wo, hyɛ no ma nwie.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'To so',
  decrement: 'Te so',
  clear: 'Yi firi mu',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Twerɛ atwerɛdeɛ no nyinaa (dodoɔ: {0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Nsoromma {0} wɔ {1} mu',
  clear: 'Yi nsoromma no firi hɔ',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Deɛ ɛsua koraa',
  end: 'Deɛ ɛdɔɔso koraa',
  thumb: 'Boɔ {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Hwehwɛ fael anaa twe bɛto ha',
  uploadAll: 'Fa to so',
  clearAll: 'Yi ne nyinaa',
  removeFile: 'Yi {0} firi hɔ',
  cancelFile: 'Twa {0} mu',
  retryFile: 'Sɔ {0} hwɛ bio',
  filesAdded: 'Wɔde fael {0} aka ho',
  preparing: 'Ɛreyɛ ho adwuma',
  queued: 'Ayɛ krado',
  uploading: 'Ɛde reto so',
  uploaded: 'Wɔde ato so',
  error: 'Wɔantumi amfa anto so',
  canceled: 'Wɔatwa mu',
  type: 'Wɔmma fael yi su ho kwan',
  tooSmall: 'Ɛsua sene {0}',
  tooLarge: 'Ɛso sene {0}',
  tooMany: 'Fael no boro {0}',
  upload: 'Wɔantumi amfa anto so',
  remove: 'Wɔantumi anyi amfiri hɔ',
  previewFile: 'Hwɛ {0} kan',
  downloadFile: 'Twe {0}',
  rejected: 'Wɔannye fael no',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Nsaanodeɛ, hwee nni mu',
  signed: 'Nsaanodeɛ, wɔde ahyɛ aseɛ',
  typeMode: 'Twerɛ wo din',
  typeLabel: 'Din',
  clear: 'Yi firi mu',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Ahosuo',
  dialog: 'Ahosuo pawbea',
  area: 'Ahosuo mu den ne hyerɛn',
  colors: 'Ahosuo ahodoɔ',
  recentColors: 'Ahosuo a wode dii dwuma nnansa yi',
  noColor: 'Ahosuo biara nni hɔ',
  apply: 'Fa di dwuma',
  cancel: 'Twa mu',
  current: 'Deɛ ɛwɔ hɔ seesei',
  previous: 'Deɛ atwam',
  clear: 'Yi firi mu',
  hex: 'Hex',
  switchToSwatches: 'Kyerɛ ahosuo nhwɛsoɔ',
  switchToArea: 'Kyerɛ ahosuo beaeɛ',
  saturation: 'Ahosuo mu den',
  brightness: 'Hyerɛn',
  hue: 'Ahosuo su',
  alpha: 'Sɛdeɛ ɛkata soɔ',
  format: 'Ahosuo nhyehyɛeɛ',
  solid: 'Ahosuo baako',
  gradient: 'Ahosuo nsesaeɛ',
  stop: 'Ahosuo gyinabea {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Ahosuo',
  saturation: 'Ahosuo mu den',
  brightness: 'Hyerɛn',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Ahosuo su',
  alpha: 'Sɛdeɛ ɛkata soɔ',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Yi firi mu',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Ahosuo biara nni hɔ',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Ahosuo ahodoɔ',
  noColor: 'Ahosuo biara nni hɔ',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Kasa dane atwerɛ',
  start: 'Hyɛ aseɛ tie',
  stop: 'Gyae tie',
  unsupported: 'Brawsa yi ntumi nte kasa nnane no atwerɛ',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Fa kɔ',
});
