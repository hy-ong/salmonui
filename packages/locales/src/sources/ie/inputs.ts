// Interlingue (Occidental) text of the @salmonui/inputs families.

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description, in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'rubi'],
  [45, 'orangi'],
  [70, 'yelb'],
  [100, 'yelb-verdi'],
  [155, 'verdi'],
  [190, 'cyan'],
  [250, 'blu'],
  [285, 'purpur'],
  [330, 'magenta'],
  [345, 'rosa'],
  [361, 'rubi'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'rubi';

/** The hue comes first and its modifiers follow ("rubi obscur", "blu grisatri clar"). */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'transparent';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' tre obscur' : l < 38 ? ' obscur' : l > 85 ? ' tre clar' : l > 65 ? ' clar' : '';
  let name: string;
  if (l < 6) name = 'nigri';
  else if (l > 97) name = 'blanc';
  else if (s < 10) name = `grisi${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'orangi' || hue === 'rubi') && l < 38 && s < 85;
    const tone = s < 35 ? ' grisatri' : s > 85 ? ' vivid' : '';
    name = `${brown ? 'brun' : hue}${tone}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% opac` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Vacuar',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Vacuar',
  incomplete: 'Ples completar li valore.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Augmentar',
  decrement: 'Diminuer',
  clear: 'Vacuar',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Intra {0} caractere', other: 'Intra omni {0} caracteres' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0} de {1} stelle', other: '{0} de {1} stelles' },
  clear: 'Vacuar li evaluation',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minim',
  end: 'Maxim',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Explorar o depositar files',
  uploadAll: 'Incargar',
  clearAll: 'Vacuar',
  removeFile: 'Remover {0}',
  cancelFile: 'Anullar {0}',
  retryFile: 'Provar denov {0}',
  filesAdded: { one: '{0} file adjuntet', other: '{0} files adjuntet' },
  queued: 'Pret',
  uploading: 'Incargante',
  uploaded: 'Incargat',
  error: 'Incargation fallit',
  canceled: 'Anullat',
  type: 'Tip de file ne permisset',
  tooSmall: 'Plu micri quam {0}',
  tooLarge: 'Plu grand quam {0}',
  tooMany: { one: 'Plu quam {0} file', other: 'Plu quam {0} files' },
  upload: 'Incargation fallit',
  remove: 'Remotion fallit',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Signatura, vacui',
  signed: 'Signatura, signat',
  typeMode: 'Tippa vor nómine',
  typeLabel: 'Nómine',
  clear: 'Vacuar',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Color',
  dialog: 'Selector de color',
  area: 'Saturation e luminositá',
  colors: 'Colores',
  recentColors: 'Colores recent',
  noColor: 'Null color',
  apply: 'Applicar',
  cancel: 'Anullar',
  current: 'Actual',
  previous: 'Precedent',
  clear: 'Vacuar',
  hex: 'Hex',
  switchToSwatches: 'Monstrar specimenes',
  switchToArea: 'Monstrar li area de colores',
  saturation: 'Saturation',
  brightness: 'Luminositá',
  hue: 'Tinte',
  alpha: 'Alfa',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Color',
  saturation: 'Saturation',
  brightness: 'Luminositá',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Tinte',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Vacuar',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Null color',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Colores',
  noColor: 'Null color',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Parol a textu',
  start: 'Comensar escutar',
  stop: 'Cessar escutar',
  unsupported: 'Li reconossentie de parol ne es suportat in ti-ci navigator',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Inviar',
});
