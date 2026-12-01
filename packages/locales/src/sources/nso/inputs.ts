// Northern Sotho (Sesotho sa Leboa) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'khubedu'],
  [45, 'namune'],
  [70, 'serolwana'],
  [100, 'serolwana-tala'],
  [155, 'tala'],
  [190, 'saeane'],
  [250, 'talalerata'],
  [285, 'phepolo'],
  [330, 'majenta'],
  [345, 'pinki'],
  [361, 'khubedu'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'khubedu';

// The descriptions follow the color name as short clauses ("it is dark").
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'e bonagala ka gare';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ', e fifetše kudu' : l < 38 ? ', e fifetše' : l > 85 ? ', e hlakile kudu' : l > 65 ? ', e hlakile' : '';
  let name: string;
  if (l < 6) name = 'ntsho';
  else if (l > 97) name = 'tšhweu';
  else if (s < 10) name = `putswa${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'namune' || hue === 'khubedu') && l < 38 && s < 85;
    name = `${brown ? 'sootho' : hue}${lightness}${s < 35 ? ', e na le putswa' : s > 85 ? ', e a phadima' : ''}`;
  }
  return color.alpha < 1 ? `${name}, go se bonagale ka gare ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Hlakola',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Hlakola',
  incomplete: 'Hle fetša boleng.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Oketša',
  decrement: 'Fokotša',
  clear: 'Hlakola',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Tsenya ditlhaka ka moka: {0}',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Dinaledi: {0} go {1}',
  clear: 'Hlakola tekanyo',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Bonnyane',
  end: 'Bogolo',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Phuruphutša goba o lahlele difaele mo',
  uploadAll: 'Laišetša',
  clearAll: 'Hlakola',
  removeFile: 'Tloša: {0}',
  cancelFile: 'Khansela: {0}',
  retryFile: 'Leka gape: {0}',
  filesAdded: 'Difaele tše di okeditšwego: {0}',
  queued: 'E loketše',
  uploading: 'E a laišetša',
  uploaded: 'E laišeditšwe',
  error: 'Go laišetša go paletšwe',
  canceled: 'E khanseditšwe',
  type: 'Mohuta wo wa faele ga o dumelelwe',
  tooSmall: 'E nyane go feta {0}',
  tooLarge: 'E kgolo go feta {0}',
  tooMany: 'Palo ya difaele e feta {0}',
  upload: 'Go laišetša go paletšwe',
  remove: 'Go tloša go paletšwe',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Mosaeno, ga go na selo',
  signed: 'Mosaeno, o saenilwe',
  typeMode: 'Ngwala leina la gago',
  typeLabel: 'Leina',
  clear: 'Hlakola',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Mmala',
  dialog: 'Kgetho ya mmala',
  area: 'Botebo bja mmala le kganyo',
  colors: 'Mebala',
  recentColors: 'Mebala ya bjale',
  noColor: 'Ga go mmala',
  apply: 'Diriša',
  cancel: 'Khansela',
  current: 'Wa bjale',
  previous: 'Wa pele',
  clear: 'Hlakola',
  hex: 'Hex',
  switchToSwatches: 'Bontšha mehlala ya mebala',
  switchToArea: 'Bontšha lefelo la mebala',
  saturation: 'Botebo bja mmala',
  brightness: 'Kganyo',
  hue: 'Mohuta wa mmala',
  alpha: 'Go se bonagale ka gare',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Mmala',
  saturation: 'Botebo bja mmala',
  brightness: 'Kganyo',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Mohuta wa mmala',
  alpha: 'Go se bonagale ka gare',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Hlakola',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Ga go mmala',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Mebala',
  noColor: 'Ga go mmala',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Polelo go mongwalo',
  start: 'Thoma go theeletša',
  stop: 'Emiša go theeletša',
  unsupported: 'Go lemoga polelo ga go thekgwe ke sefetleki se',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Romela',
});
