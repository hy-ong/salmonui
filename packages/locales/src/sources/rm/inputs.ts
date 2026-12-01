// Romansh (Rumantsch Grischun) text of the @salmonui/inputs families. Colour
// names are masculine ("il blau"); the adjectives follow them ("blau stgir").
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'cotschen'],
  [45, 'oransch'],
  [70, 'mellen'],
  [100, 'verd-mellen'],
  [155, 'verd'],
  [190, 'cian'],
  [250, 'blau'],
  [285, 'violet'],
  [330, 'magenta'],
  [345, 'rosa'],
  [361, 'cotschen'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'cotschen';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'transparent';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' fitg stgir' : l < 38 ? ' stgir' : l > 85 ? ' fitg cler' : l > 65 ? ' cler' : '';
  let name: string;
  if (l < 6) name = 'nair';
  else if (l > 97) name = 'alv';
  else if (s < 10) name = `grisch${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'oransch' || hue === 'cotschen') && l < 38 && s < 85;
    name = `${brown ? 'brin' : hue}${s < 35 ? ' smort' : s > 85 ? ' viv' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% opac` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Svidar',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Svidar',
  incomplete: 'Cumplettescha la valur.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Augmentar',
  decrement: 'Reducir',
  clear: 'Svidar',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Endatescha {0} caracter', other: 'Endatescha tut ils {0} caracters' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0} da {1} staila', other: '{0} da {1} stailas' },
  clear: 'Stizzar la valitaziun',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimum',
  end: 'Maximum',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Tschertgar u trair qua datotecas',
  uploadAll: 'Chargiar si',
  clearAll: 'Svidar',
  removeFile: 'Allontanar: {0}',
  cancelFile: 'Interrumper: {0}',
  retryFile: 'Empruvar anc ina giada: {0}',
  filesAdded: { one: '{0} datoteca agiuntada', other: '{0} datotecas agiuntadas' },
  queued: 'Pront',
  uploading: 'Chargiar si',
  uploaded: 'Chargià si',
  error: 'Chargiar si n’è betg reussì',
  canceled: 'Interrut',
  type: 'Tip da datoteca betg permess',
  tooSmall: 'Pli pitschen che {0}',
  tooLarge: 'Pli grond che {0}',
  tooMany: { one: 'Dapli che {0} datoteca', other: 'Dapli che {0} datotecas' },
  upload: 'Chargiar si n’è betg reussì',
  remove: 'Allontanar n’è betg reussì',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Suttascripziun, vida',
  signed: 'Suttascripziun, suttascrit',
  typeMode: 'Tippar tes num',
  typeLabel: 'Num',
  clear: 'Svidar',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Colur',
  dialog: 'Selecziun da colur',
  area: 'Saturaziun e clerezza',
  colors: 'Colurs',
  recentColors: 'Colurs utilisadas da curt',
  noColor: 'Nagina colur',
  apply: 'Applitgar',
  cancel: 'Interrumper',
  current: 'Actuala',
  previous: 'Precedenta',
  clear: 'Svidar',
  hex: 'Hex',
  switchToSwatches: 'Mussar las colurs predefinidas',
  switchToArea: 'Mussar il champ da colurs',
  saturation: 'Saturaziun',
  brightness: 'Clerezza',
  hue: 'Tun da colur',
  alpha: 'Alfa',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Colur',
  saturation: 'Saturaziun',
  brightness: 'Clerezza',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Tun da colur',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Svidar',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Nagina colur',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Colurs',
  noColor: 'Nagina colur',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Lingua discurrida en text',
  start: 'Cumenzar a tadlar',
  stop: 'Chalar da tadlar',
  unsupported: 'La renconuschientscha vocala na vegn betg sustegnida da quest navigatur',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Trametter',
});
