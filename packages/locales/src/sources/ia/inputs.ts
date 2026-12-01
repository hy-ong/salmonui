// Interlingua text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'rubie'],
  [45, 'orange'],
  [70, 'jalne'],
  [100, 'verde jalnastre'],
  [155, 'verde'],
  [190, 'cyan'],
  [250, 'blau'],
  [285, 'purpure'],
  [330, 'magenta'],
  [345, 'rosa'],
  [361, 'rubie'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'rubie';

/** Interlingua adjectives do not agree, so the modifiers follow the color name unchanged. */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'transparente';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' multo obscur' : l < 38 ? ' obscur' : l > 85 ? ' multo clar' : l > 65 ? ' clar' : '';
  let name: string;
  if (l < 6) name = 'nigre';
  else if (l > 97) name = 'blanc';
  else if (s < 10) name = `gris${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'orange' || hue === 'rubie') && l < 38 && s < 85;
    name = `${brown ? 'brun' : hue}${s < 35 ? ' grisastre' : s > 85 ? ' vivide' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, opacitate: ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Vacuar',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Vacuar',
  incomplete: 'Per favor completa le valor.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Augmentar',
  decrement: 'Diminuer',
  clear: 'Vacuar',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Insere {0} character', other: 'Insere tote le {0} characteres' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0} de {1} stella', other: '{0} de {1} stellas' },
  clear: 'Vacuar le evalutation',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimo',
  end: 'Maximo',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Percurre o depone files',
  uploadAll: 'Incargar',
  clearAll: 'Vacuar',
  removeFile: 'Remover {0}',
  cancelFile: 'Cancellar {0}',
  retryFile: 'Reprobar {0}',
  filesAdded: { one: '{0} file addite', other: '{0} files addite' },
  queued: 'Preste',
  uploading: 'Incargamento',
  uploaded: 'Incargate',
  error: 'Incargamento fallite',
  canceled: 'Cancellate',
  type: 'Typo de file non permittite',
  tooSmall: 'Plus parve que {0}',
  tooLarge: 'Plus grande que {0}',
  tooMany: { one: 'Plus de {0} file', other: 'Plus de {0} files' },
  upload: 'Incargamento fallite',
  remove: 'Remotion fallite',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Signatura, vacue',
  signed: 'Signatura, signate',
  typeMode: 'Scribe vostre nomine',
  typeLabel: 'Nomine',
  clear: 'Vacuar',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Color',
  dialog: 'Selector de colores',
  area: 'Saturation e luminositate',
  colors: 'Colores',
  recentColors: 'Colores recente',
  noColor: 'Nulle color',
  apply: 'Applicar',
  cancel: 'Cancellar',
  current: 'Actual',
  previous: 'Precedente',
  clear: 'Vacuar',
  hex: 'Hex',
  switchToSwatches: 'Monstrar le specimens',
  switchToArea: 'Monstrar le area de color',
  saturation: 'Saturation',
  brightness: 'Luminositate',
  hue: 'Tinta',
  alpha: 'Alpha',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Color',
  saturation: 'Saturation',
  brightness: 'Luminositate',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Tinta',
  alpha: 'Alpha',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Vacuar',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Nulle color',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Colores',
  noColor: 'Nulle color',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Voce a texto',
  start: 'Comenciar a ascoltar',
  stop: 'Cessar de ascoltar',
  unsupported: 'Le recognition vocal non es supportate in iste navigator',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Submitter',
});
