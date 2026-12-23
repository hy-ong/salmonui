// Irish text of the @salmonui/inputs families.

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description, in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'dearg'],
  [45, 'oráiste'],
  [70, 'buí'],
  [100, 'buíghlas'],
  [155, 'glas'],
  [190, 'cian'],
  [250, 'gorm'],
  [285, 'corcra'],
  [330, 'maigeanta'],
  [345, 'bándearg'],
  [361, 'dearg'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'dearg';

/** The color comes first, then its modifiers ("gorm glé an-dorcha"). */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'trédhearcach';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' an-dorcha' : l < 38 ? ' dorcha' : l > 85 ? ' an-éadrom' : l > 65 ? ' éadrom' : '';
  let name: string;
  if (l < 6) name = 'dubh';
  else if (l > 97) name = 'bán';
  else if (s < 10) name = `liath${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'oráiste' || hue === 'dearg') && l < 38 && s < 85;
    name = `${brown ? 'donn' : hue}${s < 35 ? ' scothliath' : s > 85 ? ' glé' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, teimhneacht ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Glan',
  showPassword: 'Taispeáin an pasfhocal',
  search: 'Cuardaigh',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Glan',
  incomplete: 'Críochnaigh an luach.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Méadaigh',
  decrement: 'Laghdaigh',
  clear: 'Glan',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Cuir isteach na carachtair go léir ({0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{0} as {1} réalta',
  clear: 'Glan an rátáil',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Íosluach',
  end: 'Uasluach',
  thumb: 'Luach {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Brabhsáil nó scaoil comhaid anseo',
  uploadAll: 'Uaslódáil',
  clearAll: 'Glan',
  removeFile: 'Bain {0}',
  cancelFile: 'Cealaigh {0}',
  retryFile: 'Bain triail eile as: {0}',
  filesAdded: { one: 'Cuireadh {0} chomhad leis', two: 'Cuireadh {0} chomhad leis', few: 'Cuireadh {0} chomhad leis', many: 'Cuireadh {0} gcomhad leis', other: 'Cuireadh {0} comhad leis' },
  preparing: 'Á phróiseáil',
  queued: 'Réidh',
  uploading: 'Á uaslódáil',
  uploaded: 'Uaslódáilte',
  error: 'Theip ar an uaslódáil',
  canceled: 'Cealaithe',
  type: 'Ní cheadaítear an cineál comhaid seo',
  tooSmall: 'Níos lú ná {0}',
  tooLarge: 'Níos mó ná {0}',
  tooMany: { one: 'Níos mó ná {0} chomhad', two: 'Níos mó ná {0} chomhad', few: 'Níos mó ná {0} chomhad', many: 'Níos mó ná {0} gcomhad', other: 'Níos mó ná {0} comhad' },
  upload: 'Theip ar an uaslódáil',
  remove: 'Theip ar an mbaint',
  previewFile: 'Réamhamharc ar {0}',
  downloadFile: 'Íoslódáil {0}',
  rejected: 'Diúltaíodh don chomhad',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Síniú, folamh',
  signed: 'Síniú, sínithe',
  typeMode: 'Clóscríobh d’ainm',
  typeLabel: 'Ainm',
  clear: 'Glan',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Dath',
  dialog: 'Roghnóir datha',
  area: 'Sáithiú agus gile',
  colors: 'Dathanna',
  recentColors: 'Dathanna le déanaí',
  noColor: 'Gan dath',
  apply: 'Cuir i bhfeidhm',
  cancel: 'Cealaigh',
  current: 'Reatha',
  previous: 'Roimhe seo',
  clear: 'Glan',
  hex: 'Heics',
  switchToSwatches: 'Taispeáin na samplaí datha',
  switchToArea: 'Taispeáin an limistéar datha',
  saturation: 'Sáithiú',
  brightness: 'Gile',
  hue: 'Lí',
  alpha: 'Teimhneacht',
  format: 'Formáid datha',
  solid: 'Aondathach',
  gradient: 'Grádán',
  stop: 'Pointe datha {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Dath',
  saturation: 'Sáithiú',
  brightness: 'Gile',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Lí',
  alpha: 'Teimhneacht',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Glan',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Gan dath',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Dathanna',
  noColor: 'Gan dath',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Caint go téacs',
  start: 'Tosaigh ag éisteacht',
  stop: 'Stop ag éisteacht',
  unsupported: 'Ní thacaítear le haithint cainte sa bhrabhsálaí seo',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Cuir isteach',
});
