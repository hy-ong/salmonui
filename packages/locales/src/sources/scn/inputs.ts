// Sicilian text of the @salmonui/inputs families. Sicilian plural categories
// are one, many and other; "many" (a million and up) puts "di" before the noun.

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description, in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'russu'],
  [45, 'aranciu'],
  [70, 'giallu'],
  [100, 'giallu virdi'],
  [155, 'virdi'],
  [190, 'cianu'],
  [250, 'blu'],
  [285, 'pavunazzu'],
  [330, 'magenta'],
  [345, 'rosa'],
  [361, 'russu'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'russu';

/** A Sicilian description of a color for `aria-valuetext` and swatch names: the hue, then saturation and lightness. */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'trasparenti';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' scuru assai' : l < 38 ? ' scuru' : l > 85 ? ' chiaru assai' : l > 65 ? ' chiaru' : '';
  let name: string;
  if (l < 6) name = 'nìuru';
  else if (l > 97) name = 'biancu';
  else if (s < 10) name = `grigiu${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'aranciu' || hue === 'russu') && l < 38 && s < 85;
    name = `${brown ? 'marruni' : hue}${s < 35 ? ' grigiastru' : s > 85 ? ' vivu' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, opacu ô ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Scancella',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Scancella',
  incomplete: 'Cumpleta u valuri.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Aumenta',
  decrement: 'Riduci',
  clear: 'Scancella',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Metti tutti i caràttiri ({0})', many: 'Metti tutti i caràttiri ({0})', other: 'Metti tutti i caràttiri ({0})' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: 'Stiddi: {0} di {1}', many: 'Stiddi: {0} di {1}', other: 'Stiddi: {0} di {1}' },
  clear: 'Scancella a valutazzioni',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Mìnimu',
  end: 'Màssimu',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Sfogghia o strascina ccà i file',
  uploadAll: 'Carrica',
  clearAll: 'Scancella',
  removeFile: 'Leva {0}',
  cancelFile: 'Annulla {0}',
  retryFile: 'Prova arrè {0}',
  filesAdded: { one: '{0} file agghiunciutu', many: '{0} di file agghiunciuti', other: '{0} file agghiunciuti' },
  queued: 'Prontu',
  uploading: 'Carricamentu',
  uploaded: 'Carricatu',
  error: 'Carricamentu fallutu',
  canceled: 'Annullatu',
  type: 'Tipu di file nun pirmissu',
  tooSmall: 'Cchiù nicu di {0}',
  tooLarge: 'Cchiù granni di {0}',
  tooMany: { one: 'Cchiù di {0} file', many: 'Cchiù di {0} di file', other: 'Cchiù di {0} file' },
  upload: 'Carricamentu fallutu',
  remove: 'Livata fallita',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Firma, vacanti',
  signed: 'Firma, firmatu',
  typeMode: 'Scrivi u to nomu',
  typeLabel: 'Nomu',
  clear: 'Scancella',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Culuri',
  dialog: 'Scelta dû culuri',
  area: 'Saturazzioni e luminusità',
  colors: 'Culura',
  recentColors: 'Culura ricenti',
  noColor: 'Nuddu culuri',
  apply: 'Apprica',
  cancel: 'Annulla',
  current: 'Attuali',
  previous: 'Pricidenti',
  clear: 'Scancella',
  hex: 'Esadicimali',
  switchToSwatches: 'Ammustra i campiuni',
  switchToArea: 'Ammustra a zona dî culura',
  saturation: 'Saturazzioni',
  brightness: 'Luminusità',
  hue: 'Tunalità',
  alpha: 'Alfa',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Culuri',
  saturation: 'Saturazzioni',
  brightness: 'Luminusità',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Tunalità',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Scancella',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Nuddu culuri',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Culura',
  noColor: 'Nuddu culuri',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Dâ vuci ô testu',
  start: 'Accumenza a sèntiri',
  stop: 'Finisci di sèntiri',
  unsupported: 'U ricanuscimentu vucali nun è suppurtatu nta stu navigaturi',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Manna',
});
