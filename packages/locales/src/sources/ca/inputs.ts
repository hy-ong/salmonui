// Catalan text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'vermell'],
  [45, 'taronja'],
  [70, 'groc'],
  [100, 'verd groguenc'],
  [155, 'verd'],
  [190, 'cian'],
  [250, 'blau'],
  [285, 'porpra'],
  [330, 'magenta'],
  [345, 'rosa'],
  [361, 'vermell'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'vermell';

/** The color names are masculine ("el vermell"), and so are the adjectives after them. */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'transparent';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' molt fosc' : l < 38 ? ' fosc' : l > 85 ? ' molt clar' : l > 65 ? ' clar' : '';
  let name: string;
  if (l < 6) name = 'negre';
  else if (l > 97) name = 'blanc';
  else if (s < 10) name = `gris${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'taronja' || hue === 'vermell') && l < 38 && s < 85;
    name = `${brown ? 'marró' : hue}${s < 35 ? ' grisós' : s > 85 ? ' viu' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, opacitat: ${Math.round(color.alpha * 100)} %` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Esborra',
  showPassword: 'Mostra la contrasenya',
  search: 'Cerca',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Esborra',
  incomplete: 'Completeu el valor.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Incrementa',
  decrement: 'Redueix',
  clear: 'Esborra',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Introduïu tots els caràcters ({0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Estrelles: {0} de {1}',
  clear: 'Esborra la valoració',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Mínim',
  end: 'Màxim',
  thumb: 'Valor {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Trieu fitxers o deixeu-los anar aquí',
  uploadAll: 'Puja',
  clearAll: 'Esborra',
  removeFile: 'Elimina {0}',
  cancelFile: 'Cancel·la {0}',
  retryFile: 'Torna a provar {0}',
  filesAdded: { one: 'S’ha afegit {0} fitxer', many: 'S’han afegit {0} de fitxers', other: 'S’han afegit {0} fitxers' },
  preparing: "S'està processant",
  queued: 'A punt',
  uploading: 'S’està pujant',
  uploaded: 'Pujat',
  error: 'La pujada ha fallat',
  canceled: 'Cancel·lat',
  type: 'Tipus de fitxer no permès',
  tooSmall: 'Mida inferior a {0}',
  tooLarge: 'Mida superior a {0}',
  tooMany: { one: 'Més de {0} fitxer', many: 'Més de {0} de fitxers', other: 'Més de {0} fitxers' },
  upload: 'La pujada ha fallat',
  remove: 'L’eliminació ha fallat',
  previewFile: 'Previsualitza {0}',
  downloadFile: 'Baixa {0}',
  rejected: 'Fitxer rebutjat',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Signatura, buida',
  signed: 'Signatura, signada',
  typeMode: 'Escriviu el vostre nom',
  typeLabel: 'Nom',
  clear: 'Esborra',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Color',
  dialog: 'Selector de color',
  area: 'Saturació i brillantor',
  colors: 'Colors',
  recentColors: 'Colors recents',
  noColor: 'Cap color',
  apply: 'Aplica',
  cancel: 'Cancel·la',
  current: 'Actual',
  previous: 'Anterior',
  clear: 'Esborra',
  hex: 'Hex.',
  switchToSwatches: 'Mostra les mostres',
  switchToArea: 'Mostra l’àrea de color',
  saturation: 'Saturació',
  brightness: 'Brillantor',
  hue: 'To',
  alpha: 'Alfa',
  format: 'Format de color',
  solid: 'Sòlid',
  gradient: 'Degradat',
  stop: 'Punt de color {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Color',
  saturation: 'Saturació',
  brightness: 'Brillantor',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'To',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Esborra',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Cap color',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Colors',
  noColor: 'Cap color',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Veu a text',
  start: 'Comença a escoltar',
  stop: 'Deixa d’escoltar',
  unsupported: 'Aquest navegador no admet el reconeixement de veu',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Envia',
});
