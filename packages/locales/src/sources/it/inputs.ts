// it text of the @salmonui/inputs families (see ../it.ts). The
// `validation*` keys of every field are the `validation` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so core needs no inputs types). */
export interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description in @salmonui/inputs (color.ts), in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'rosso'],
  [45, 'arancione'],
  [70, 'giallo'],
  [100, 'verde giallastro'],
  [155, 'verde'],
  [190, 'ciano'],
  [250, 'blu'],
  [285, 'viola'],
  [330, 'magenta'],
  [345, 'rosa'],
  [361, 'rosso'],
];

/** The hue's name for the hue slider's `aria-valuetext` ("verde"). Not exported, like `colorName`. */
const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'rosso';

/**
 * The Italian description of a color for `aria-valuetext` and swatch names
 * ("verde intenso scuro", "grigio chiaro", "trasparente"). Color nouns are all
 * masculine, so the adjectives agree. Not exported: every named export of
 * this file is a catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'trasparente';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' molto scuro' : l < 38 ? ' scuro' : l > 85 ? ' molto chiaro' : l > 65 ? ' chiaro' : '';
  let name: string;
  if (l < 6) name = 'nero';
  else if (l > 97) name = 'bianco';
  else if (s < 10) name = `grigio${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'arancione' || hue === 'rosso') && l < 38 && s < 85;
    name = `${brown ? 'marrone' : hue}${s < 35 ? ' grigiastro' : s > 85 ? ' intenso' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, opacità: ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Cancella',
  showPassword: 'Mostra password',
  search: 'Cerca',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Cancella',
  incomplete: 'Completa il valore.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Aumenta',
  decrement: 'Diminuisci',
  clear: 'Cancella',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Inserisci {0} carattere', many: 'Inserisci tutti i caratteri ({0})', other: 'Inserisci tutti i caratteri ({0})' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0} su {1} stella', many: '{0} su {1} di stelle', other: '{0} su {1} stelle' },
  clear: 'Cancella valutazione',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimo',
  end: 'Massimo',
  thumb: 'Valore {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Sfoglia o trascina qui i file',
  uploadAll: 'Carica',
  clearAll: 'Cancella',
  removeFile: 'Rimuovi {0}',
  cancelFile: 'Annulla {0}',
  retryFile: 'Riprova {0}',
  filesAdded: { one: '{0} file aggiunto', many: '{0} di file aggiunti', other: '{0} file aggiunti' },
  preparing: 'Elaborazione in corso',
  queued: 'Pronto',
  uploading: 'Caricamento in corso',
  uploaded: 'Caricato',
  error: 'Caricamento non riuscito',
  canceled: 'Annullato',
  type: 'Tipo di file non consentito',
  tooSmall: 'Dimensioni inferiori a {0}',
  tooLarge: 'Dimensioni superiori a {0}',
  tooMany: { one: 'Più di {0} file', many: 'Più di {0} di file', other: 'Più di {0} file' },
  upload: 'Caricamento non riuscito',
  remove: 'Rimozione non riuscita',
  previewFile: 'Anteprima di {0}',
  downloadFile: 'Scarica {0}',
  rejected: 'File rifiutato',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Firma, vuota',
  signed: 'Firma, inserita',
  typeMode: 'Digita il tuo nome',
  typeLabel: 'Nome',
  clear: 'Cancella',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Colore',
  dialog: 'Selettore colore',
  area: 'Saturazione e luminosità',
  colors: 'Colori',
  recentColors: 'Colori recenti',
  noColor: 'Nessun colore',
  apply: 'Applica',
  cancel: 'Annulla',
  current: 'Attuale',
  previous: 'Precedente',
  clear: 'Cancella',
  hex: 'Hex',
  switchToSwatches: 'Mostra campioni di colore',
  switchToArea: 'Mostra area colore',
  saturation: 'Saturazione',
  brightness: 'Luminosità',
  hue: 'Tonalità',
  alpha: 'Opacità',
  format: 'Formato colore',
  solid: 'Tinta unita',
  gradient: 'Sfumatura',
  stop: 'Punto colore {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Colore',
  saturation: 'Saturazione',
  brightness: 'Luminosità',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Tonalità',
  alpha: 'Opacità',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Cancella',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Nessun colore',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Colori',
  noColor: 'Nessun colore',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Dettatura vocale',
  start: 'Avvia ascolto',
  stop: 'Interrompi ascolto',
  unsupported: 'Il riconoscimento vocale non è supportato in questo browser',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Invia',
});
