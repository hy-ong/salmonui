// Zhuang (Standard Zhuang, Latin orthography) text of the @salmonui/inputs
// families. Colour names follow Zhuang word order: the hue comes first, then
// the lightness ("lamz laep"), then the saturation after a comma.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'hoengz'],
  [45, 'makgam'],
  [70, 'henj'],
  [100, 'henjheu'],
  [155, 'heu'],
  [190, 'lamzheu'],
  [250, 'lamz'],
  [285, 'aeuj'],
  [330, 'hoengzaeuj'],
  [345, 'hoengzmaeq'],
  [361, 'hoengz'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'hoengz';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'doengrongh';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' laep raixcaix' : l < 38 ? ' laep' : l > 85 ? ' oiq raixcaix' : l > 65 ? ' oiq' : '';
  let name: string;
  if (l < 6) name = 'ndaem';
  else if (l > 97) name = 'hau';
  else if (s < 10) name = `mong${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'makgam' || hue === 'hoengz') && l < 38 && s < 85;
    name = `${brown ? 'saek namh' : hue}${lightness}${s < 35 ? ', loq mong' : s > 85 ? ', sien' : ''}`;
  }
  return color.alpha < 1 ? `${name}, mbouj doengrongh ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Cawz seuq',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Cawz seuq',
  incomplete: 'Cingj dienz caez gij ciz.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Gya',
  decrement: 'Gemj',
  clear: 'Cawz seuq',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { other: 'Dienz cienzbouh {0} aen cih' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { other: '{0} aen ndaundeiq, gungh {1}' },
  clear: 'Cawz dajfaen',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Ceiq iq',
  end: 'Ceiq hung',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Yawj roxnaeuz rag vwnzgen daeuj',
  uploadAll: 'Soengq hwnj',
  clearAll: 'Cawz seuq',
  removeFile: 'Dawz ok: {0}',
  cancelFile: 'Cijsiuh: {0}',
  retryFile: 'Caiq sawq: {0}',
  filesAdded: { other: 'Gaenq gya {0} aen vwnzgen' },
  queued: 'Bwhndei',
  uploading: 'Cingq soengq hwnj',
  uploaded: 'Gaenq soengq hwnj',
  error: 'Soengq hwnj mbouj baenz',
  canceled: 'Gaenq cijsiuh',
  type: 'Loih vwnzgen mbouj hawj yungh',
  tooSmall: 'Iq gvaq {0}',
  tooLarge: 'Hung gvaq {0}',
  tooMany: { other: 'Lai gvaq {0} aen vwnzgen' },
  upload: 'Soengq hwnj mbouj baenz',
  remove: 'Dawz ok mbouj baenz',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Cienhmingz, byouq',
  signed: 'Cienhmingz, gaenq sij',
  typeMode: 'Dwk coh mwngz',
  typeLabel: 'Coh',
  clear: 'Cawz seuq',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Saek',
  dialog: 'Genj saek',
  area: 'Saeknoengz caeuq rongh',
  colors: 'Gij saek',
  recentColors: 'Saek ngamq yungh',
  noColor: 'Mbouj miz saek',
  apply: 'Yungh',
  cancel: 'Cijsiuh',
  current: 'Seizneix',
  previous: 'Gaxgonq',
  clear: 'Cawz seuq',
  hex: 'Hex',
  switchToSwatches: 'Yienh gij saek genj',
  switchToArea: 'Yienh mienh saek',
  saturation: 'Saeknoengz',
  brightness: 'Rongh',
  hue: 'Saekdiuh',
  alpha: 'Doengrongh',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Saek',
  saturation: 'Saeknoengz',
  brightness: 'Rongh',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Saekdiuh',
  alpha: 'Doengrongh',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Cawz seuq',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Mbouj miz saek',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Gij saek',
  noColor: 'Mbouj miz saek',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Gangj vah bienq saw',
  start: 'Haidaeuz dingq',
  stop: 'Dingz dingq',
  unsupported: 'Aen liuzlanjgi neix mbouj ndaej nyinh sing',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Dizgyauh',
});
