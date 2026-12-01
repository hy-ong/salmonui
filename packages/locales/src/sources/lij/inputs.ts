// Ligurian (Genoese, official spelling of the Académia Ligùstica do Brénno)
// text of the @salmonui/inputs families. Colour names are masculine ("o cô"),
// and the adjectives follow them ("bleu scuo").
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'rosso'],
  [45, 'aranson'],
  [70, 'giano'],
  [100, 'verde-giano'],
  [155, 'verde'],
  [190, 'ciano'],
  [250, 'bleu'],
  [285, 'viola'],
  [330, 'magenta'],
  [345, 'reusa'],
  [361, 'rosso'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'rosso';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'trasparente';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' ben scuo' : l < 38 ? ' scuo' : l > 85 ? ' ben ciæo' : l > 65 ? ' ciæo' : '';
  let name: string;
  if (l < 6) name = 'neigro';
  else if (l > 97) name = 'gianco';
  else if (s < 10) name = `grixo${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'aranson' || hue === 'rosso') && l < 38 && s < 85;
    name = `${brown ? 'maròn' : hue}${s < 35 ? ' grixastro' : s > 85 ? ' vivo' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, opacitæ ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Netezzâ',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Netezzâ',
  incomplete: 'Pe piaxei, completa o valô.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Aumentâ',
  decrement: 'Diminuî',
  clear: 'Netezzâ',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Scrivi {0} carattere', other: 'Scrivi tutti i {0} caratteri' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0} de {1} stelle', other: '{0} de {1} stelle' },
  clear: 'Netezzâ a valutaçion',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimo',
  end: 'Mascimo',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Çerne ò strascina chì i file',
  uploadAll: 'Caregâ',
  clearAll: 'Netezzâ',
  removeFile: 'Levâ: {0}',
  cancelFile: 'Anulâ: {0}',
  retryFile: 'Provâ torna: {0}',
  filesAdded: { one: '{0} file azonto', other: '{0} file azonti' },
  queued: 'Pronto',
  uploading: 'Caregamento',
  uploaded: 'Caregou',
  error: 'Caregamento fallio',
  canceled: 'Anulou',
  type: 'Tipo de file no consentio',
  tooSmall: 'Ciù piccin de {0}',
  tooLarge: 'Ciù grande de {0}',
  tooMany: { one: 'Ciù de {0} file', other: 'Ciù de {0} file' },
  upload: 'Caregamento fallio',
  remove: 'Rimoçion fallia',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Firma, vêua',
  signed: 'Firma, firmou',
  typeMode: 'Scrivi o teu nomme',
  typeLabel: 'Nomme',
  clear: 'Netezzâ',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Cô',
  dialog: 'Seletô de coî',
  area: 'Saturaçion e luminoxitæ',
  colors: 'Coî',
  recentColors: 'Coî recenti',
  noColor: 'Nisciun cô',
  apply: 'Aplicâ',
  cancel: 'Anulâ',
  current: 'Atoale',
  previous: 'Precedente',
  clear: 'Netezzâ',
  hex: 'Hex',
  switchToSwatches: 'Mostrâ i campioin',
  switchToArea: 'Mostrâ l’area di coî',
  saturation: 'Saturaçion',
  brightness: 'Luminoxitæ',
  hue: 'Tonalitæ',
  alpha: 'Alfa',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Cô',
  saturation: 'Saturaçion',
  brightness: 'Luminoxitæ',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Tonalitæ',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Netezzâ',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Nisciun cô',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Coî',
  noColor: 'Nisciun cô',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Da voxe a testo',
  start: 'Començâ a ascoltâ',
  stop: 'Smette d’ascoltâ',
  unsupported: 'O riconoscimento vocale o no l’é supportou inte sto navegatô',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Mandâ',
});
