// Manx (Gaelg) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'jiarg'],
  [45, 'oranse'],
  [70, 'buigh'],
  [100, 'buigh-ghlass'],
  [155, 'glass'],
  [190, 'gorrym-glass'],
  [250, 'gorrym'],
  [285, 'corcair'],
  [330, 'jiarg-chorcair'],
  [345, 'bane-jiarg'],
  [361, 'jiarg'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'jiarg';

// Manx adjectives follow the noun: "gorrym bioyr dorraghey".
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'trooid-hoilshagh';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' feer dorraghey' : l < 38 ? ' dorraghey' : l > 85 ? ' feer soilshagh' : l > 65 ? ' soilshagh' : '';
  let name: string;
  if (l < 6) name = 'doo';
  else if (l > 97) name = 'bane';
  else if (s < 10) name = `lheeah${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'oranse' || hue === 'jiarg') && l < 38 && s < 85;
    name = `${brown ? 'doan' : hue}${s < 35 ? ' lheeahagh' : s > 85 ? ' bioyr' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, neuhrooidys ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Glenney',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Glenney',
  incomplete: 'Cur jerrey er y feeuid.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Bishaghey',
  decrement: 'Lhiehaghey',
  clear: 'Glenney',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Cur stiagh dy chooilley lettyr: {0}',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Rollageyn: {0} jeh {1}',
  clear: 'Glenney y cowrey',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Sloo',
  end: 'Smoo',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Ronsaghey ny lhig coadanyn sheese ayns shoh',
  uploadAll: 'Laadey seose',
  clearAll: 'Glenney',
  removeFile: 'Goaill ersooyl: {0}',
  cancelFile: 'Cur ass: {0}',
  retryFile: 'Prow reesht: {0}',
  filesAdded: 'Coadanyn currit rish: {0}',
  queued: 'Aarloo',
  uploading: 'Laadey seose',
  uploaded: 'Laadit seose',
  error: 'Cha dod eh ve laadit seose',
  canceled: 'Currit ass',
  type: 'Cha nel y sorçh coadan shoh lhiggit',
  tooSmall: 'Ny sloo na {0}',
  tooLarge: 'Ny smoo na {0}',
  tooMany: 'Coadanyn ny smoo na {0}',
  upload: 'Cha dod eh ve laadit seose',
  remove: 'Cha dod eh ve goit ersooyl',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Ennym-laue, follym',
  signed: 'Ennym-laue, screeuit',
  typeMode: 'Scrieu dty ennym',
  typeLabel: 'Ennym',
  clear: 'Glenney',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Daah',
  dialog: 'Reihder daah',
  area: 'Trimmid daah as soilshid',
  colors: 'Daaghyn',
  recentColors: 'Daaghyn s’jerree',
  noColor: 'Gyn daah',
  apply: 'Cur er',
  cancel: 'Cur ass',
  current: 'Nish',
  previous: 'Roie',
  clear: 'Glenney',
  hex: 'Hex',
  switchToSwatches: 'Soilshaghey daaghyn aarloo',
  switchToArea: 'Soilshaghey raue daah',
  saturation: 'Trimmid daah',
  brightness: 'Soilshid',
  hue: 'Daah',
  alpha: 'Alpha',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Daah',
  saturation: 'Trimmid daah',
  brightness: 'Soilshid',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Daah',
  alpha: 'Alpha',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Glenney',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Gyn daah',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Daaghyn',
  noColor: 'Gyn daah',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Loayrt gys teks',
  start: 'Goaill toshiaght geaishtagh',
  stop: 'Scuirr geaishtagh',
  unsupported: 'Cha nel enney er loayrt ayns y browser shoh',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Coyrt',
});
