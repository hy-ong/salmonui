// Occitan (Languedocien standard) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'roge'],
  [45, 'irange'],
  [70, 'jaune'],
  [100, 'jaune verd'],
  [155, 'verd'],
  [190, 'cian'],
  [250, 'blau'],
  [285, 'violet'],
  [330, 'magenta'],
  [345, 'ròse'],
  [361, 'roge'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'roge';

/** Shade words follow the color ("blau grisastre escur"). */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'transparent';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' fòrça escur' : l < 38 ? ' escur' : l > 85 ? ' fòrça clar' : l > 65 ? ' clar' : '';
  let name: string;
  if (l < 6) name = 'negre';
  else if (l > 97) name = 'blanc';
  else if (s < 10) name = `gris${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'irange' || hue === 'roge') && l < 38 && s < 85;
    name = `${brown ? 'brun' : hue}${s < 35 ? ' grisastre' : s > 85 ? ' viu' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, opacitat ${Math.round(color.alpha * 100)} %` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Escafar',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Escafar',
  incomplete: 'Completatz la valor.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Aumentar',
  decrement: 'Demesir',
  clear: 'Escafar',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { '=1': 'Picatz lo caractèr', other: 'Picatz totes los {0} caractèrs' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { '=1': '{0} sus {1} estela', other: '{0} sus {1} estelas' },
  clear: 'Escafar la nòta',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimum',
  end: 'Maximum',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Percórrer o depausar de fichièrs',
  uploadAll: 'Enviar',
  clearAll: 'Escafar',
  removeFile: 'Levar {0}',
  cancelFile: 'Anullar {0}',
  retryFile: 'Tornar ensajar {0}',
  filesAdded: { '=1': '{0} fichièr apondut', other: '{0} fichièrs aponduts' },
  queued: 'Prèst',
  uploading: 'Mandadís en cors',
  uploaded: 'Enviat',
  error: 'Fracàs del mandadís',
  canceled: 'Anullat',
  type: 'Tipe de fichièr pas autorizat',
  tooSmall: 'Mai pichon que {0}',
  tooLarge: 'Mai grand que {0}',
  tooMany: { '=1': 'Mai de {0} fichièr', other: 'Mai de {0} fichièrs' },
  upload: 'Fracàs del mandadís',
  remove: 'Fracàs de la supression',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Signatura, voida',
  signed: 'Signatura, signada',
  typeMode: 'Picatz vòstre nom',
  typeLabel: 'Nom',
  clear: 'Escafar',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Color',
  dialog: 'Selector de color',
  area: 'Saturacion e luminositat',
  colors: 'Colors',
  recentColors: 'Colors recentas',
  noColor: 'Cap de color',
  apply: 'Aplicar',
  cancel: 'Anullar',
  current: 'Actuala',
  previous: 'Precedenta',
  clear: 'Escafar',
  hex: 'Hexa',
  switchToSwatches: 'Afichar los escantilhons',
  switchToArea: 'Afichar la zòna de color',
  saturation: 'Saturacion',
  brightness: 'Luminositat',
  hue: 'Tinta',
  alpha: 'Alfa',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Color',
  saturation: 'Saturacion',
  brightness: 'Luminositat',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Tinta',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Escafar',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Cap de color',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Colors',
  noColor: 'Cap de color',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Parlar per escriure',
  start: 'Començar l’escota',
  stop: 'Arrestar l’escota',
  unsupported: 'La reconeissença vocala es pas presa en carga dins aqueste navegador',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Mandar',
});
