// Venetian text of the @salmonui/inputs families. Color names put the hue
// first and its modifiers after it ("verde smorto scuro").
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description in @salmonui/inputs (color.ts), in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'roso'],
  [45, 'naransa'],
  [70, 'zalo'],
  [100, 'zalo verde'],
  [155, 'verde'],
  [190, 'siano'],
  [250, 'blu'],
  [285, 'viola'],
  [330, 'majenta'],
  [345, 'roza'],
  [361, 'roso'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'roso';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'trasparente';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'scurìsimo' : l < 38 ? 'scuro' : l > 85 ? 'ciarìsimo' : l > 65 ? 'ciaro' : '';
  let name: string;
  if (l < 6) name = 'negro';
  else if (l > 97) name = 'bianco';
  else if (s < 10) name = ['grizo', lightness].filter(Boolean).join(' ');
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'naransa' || hue === 'roso') && l < 38 && s < 85;
    name = [brown ? 'maron' : hue, s < 35 ? 'smorto' : s > 85 ? 'vivo' : '', lightness].filter(Boolean).join(' ');
  }
  return color.alpha < 1 ? `${name}, opasità ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Neta',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Neta',
  incomplete: 'Conpleta el valor.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Cresi',
  decrement: 'Cala',
  clear: 'Neta',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Meti {0} caràtere', many: 'Meti tuti i {0} de caràteri', other: 'Meti tuti i {0} caràteri' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0} stela su {1}', many: '{0} de stele su {1}', other: '{0} stele su {1}' },
  clear: 'Neta la valutasion',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Mìnimo',
  end: 'Màsimo',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Sfoja o mola qua i file',
  uploadAll: 'Carga',
  clearAll: 'Neta',
  removeFile: 'Cava {0}',
  cancelFile: 'Anula {0}',
  retryFile: 'Proa danovo {0}',
  filesAdded: { one: '{0} file zontà', many: '{0} de file zontài', other: '{0} file zontài' },
  queued: 'Pronto',
  uploading: 'Drio cargar',
  uploaded: 'Cargà',
  error: 'Cargamento no riusìo',
  canceled: 'Anulà',
  type: 'Tipo de file no permeso',
  tooSmall: 'Pì picolo de {0}',
  tooLarge: 'Pì grando de {0}',
  tooMany: { one: 'Pì de {0} file', many: 'Pì de {0} de file', other: 'Pì de {0} file' },
  upload: 'Cargamento no riusìo',
  remove: 'No se ga podesto cavar',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Firma, voda',
  signed: 'Firma, fata',
  typeMode: 'Scrivi el to nome',
  typeLabel: 'Nome',
  clear: 'Neta',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Color',
  dialog: 'Selesion del color',
  area: 'Saturasion e luminozità',
  colors: 'Colori',
  recentColors: 'Colori resenti',
  noColor: 'Nisun color',
  apply: 'Àplica',
  cancel: 'Anula',
  current: 'Atuale',
  previous: 'Presedente',
  clear: 'Neta',
  hex: 'Esadesimale',
  switchToSwatches: 'Mostra i canpioni',
  switchToArea: 'Mostra l’area dei colori',
  saturation: 'Saturasion',
  brightness: 'Luminozità',
  hue: 'Tinta',
  alpha: 'Alfa',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Color',
  saturation: 'Saturasion',
  brightness: 'Luminozità',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Tinta',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Neta',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Nisun color',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Colori',
  noColor: 'Nisun color',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Da voze a testo',
  start: 'Taca a scoltar',
  stop: 'Smeti de scoltar',
  unsupported: 'El riconosimento de la voze no’l xe suportà in sto browser',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Manda',
});
