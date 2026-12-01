// Old Prussian (revived) text of the @salmonui/inputs families.
// Plural forms: `one` (1, 21, 31...) takes the singular, `zero` (0, 10-20,
// 30...) and `other` take the plural.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Neuter forms, as the color words of the Elbing Vocabulary (wurman, kirsnan, sīwan).
const HUES: readonly (readonly [number, string])[] = [
  [15, 'wurman'],
  [45, 'orānžan'],
  [70, 'gelatīnan'],
  [100, 'gelatīnzaligan'],
  [155, 'zaligan'],
  [190, 'golimbazaligan'],
  [250, 'golimban'],
  [285, 'purpuran'],
  [330, 'magentan'],
  [345, 'rōzawan'],
  [361, 'wurman'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'wurman';

/** The lightness and saturation words come before the color name, as adjectives do. */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'perswīstiskan';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'debīkai tamsan ' : l < 38 ? 'tamsan ' : l > 85 ? 'debīkai swīstan ' : l > 65 ? 'swīstan ' : '';
  let name: string;
  if (l < 6) name = 'kirsnan';
  else if (l > 97) name = 'gaylin';
  else if (s < 10) name = `${lightness}sīwan`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'orānžan' || hue === 'wurman') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'sīwiskan ' : s > 85 ? 'spīdantin ' : ''}${brown ? 'bēran' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ni-perswīstiskumas ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Isskīstint',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Isskīstint',
  incomplete: 'Ēnpeisāiti wissan wērtin.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Padebīkint',
  decrement: 'Pamaīsint',
  clear: 'Isskīstint',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: {
    zero: 'Ēnpeisāiti wissans {0} bōkstabans',
    one: 'Ēnpeisāiti wissan {0} bōkstaban',
    other: 'Ēnpeisāiti wissans {0} bōkstabans',
  },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { zero: '{0} is {1} lauksnas', one: '{0} is {1} lauksnas', other: '{0} is {1} lauksnas' },
  clear: 'Isskīstint wērtisnan',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Massaisi',
  end: 'Daūgisi',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Perlaukīt anga etlaīst failans',
  uploadAll: 'Ēnkrāut',
  clearAll: 'Isskīstint',
  removeFile: 'Isimt: {0}',
  cancelFile: 'Etwerpt: {0}',
  retryFile: 'Pērbandīt: {0}',
  filesAdded: {
    zero: '{0} failai pridātai',
    one: '{0} fails pridāts',
    other: '{0} failai pridātai',
  },
  queued: 'Gātawan',
  uploading: 'Ēnkrāusnā',
  uploaded: 'Ēnkrāutan',
  error: 'Ēnkrāusna ni isdīlinta',
  canceled: 'Etwerptan',
  type: 'Staēi failas tīps ni ast perlaīstan',
  tooSmall: 'Massaisi kāigi {0}',
  tooLarge: 'Debīkesni kāigi {0}',
  tooMany: {
    zero: 'Daūgis kāigi {0} failai',
    one: 'Daūgis kāigi {0} fails',
    other: 'Daūgis kāigi {0} failai',
  },
  upload: 'Ēnkrāusna ni isdīlinta',
  remove: 'Isimsna ni isdīlinta',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Pōpeisāsna, tūsta',
  signed: 'Pōpeisāsna, pōpeisātan',
  typeMode: 'Peisāiti swajjan emnen',
  typeLabel: 'Emmens',
  clear: 'Isskīstint',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Barwā',
  dialog: 'Barwas isrīnkisna',
  area: 'Pilniskumas bhe swīstiskumas',
  colors: 'Barwas',
  recentColors: 'Naunāisis barwas',
  noColor: 'Niainā barwā',
  apply: 'Prilaikīt',
  cancel: 'Etwerpt',
  current: 'Stawīdan',
  previous: 'Pirsdaumā',
  clear: 'Isskīstint',
  hex: 'Hex',
  switchToSwatches: 'Pawaidint barwas paraūgans',
  switchToArea: 'Pawaidint barwas plattin',
  saturation: 'Pilniskumas',
  brightness: 'Swīstiskumas',
  hue: 'Barwas tōns',
  alpha: 'Alfa',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Barwā',
  saturation: 'Pilniskumas',
  brightness: 'Swīstiskumas',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Barwas tōns',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Isskīstint',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Niainā barwā',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Barwas',
  noColor: 'Niainā barwā',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Billīsna prei tekstu',
  start: 'Prasīdint klausīsnan',
  stop: 'Apstātint klausīsnan',
  unsupported: 'Billīsnas pazīnsna ni ast pagaūtinā en stesmu brauseru',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Pasiuntīt',
});
