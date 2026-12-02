// Swiss German text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description in @salmonui/inputs (color.ts), in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'rot'],
  [45, 'orange'],
  [70, 'gälb'],
  [100, 'gälbgrüen'],
  [155, 'grüen'],
  [190, 'türkis'],
  [250, 'blau'],
  [285, 'violett'],
  [330, 'purpur'],
  [345, 'rosa'],
  [361, 'rot'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'rot';

// Lightness joins the color word ("dunkelblau", "sehr hellgrüen"); saturation goes before it.
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'transparänt';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'sehr dunkel' : l < 38 ? 'dunkel' : l > 85 ? 'sehr hell' : l > 65 ? 'hell' : '';
  let name: string;
  if (l < 6) name = 'schwarz';
  else if (l > 97) name = 'wiiss';
  else if (s < 10) name = `${lightness}grau`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'orange' || hue === 'rot') && l < 38 && s < 85;
    name = `${s < 35 ? 'gräulich ' : s > 85 ? 'chräftig ' : ''}${lightness}${brown ? 'bruun' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)} % deckend` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Lösche',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Lösche',
  incomplete: 'Bitte füll de Wärt vollständig uus.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Erhöhe',
  decrement: 'Verringere',
  clear: 'Lösche',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Gib {0} Zeiche ii', other: 'Gib alli {0} Zeiche ii' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: 'Stärn: {0} vo {1}', other: 'Stärn: {0} vo {1}' },
  clear: 'Bewärtig lösche',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Mindeschtwärt',
  end: 'Höchschtwärt',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Dateie uuswääle oder do anezie',
  uploadAll: 'Ufelade',
  clearAll: 'Lösche',
  removeFile: '{0} entferne',
  cancelFile: '{0} abbräche',
  retryFile: '{0} nomal probiere',
  filesAdded: { one: '{0} Datei hinzuegfüegt', other: '{0} Dateie hinzuegfüegt' },
  queued: 'Parat',
  uploading: 'Am Ufelade',
  uploaded: 'Ufeglade',
  error: 'Ufelade fählgschlage',
  canceled: 'Abbroche',
  type: 'Dateityp nöd erlaubt',
  tooSmall: 'Chliiner als {0}',
  tooLarge: 'Grösser als {0}',
  tooMany: { one: 'Meh als {0} Datei', other: 'Meh als {0} Dateie' },
  upload: 'Ufelade fählgschlage',
  remove: 'Entferne fählgschlage',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Unterschrift, läär',
  signed: 'Unterschrift, unterschribe',
  typeMode: 'Tipp din Name ii',
  typeLabel: 'Name',
  clear: 'Lösche',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Farb',
  dialog: 'Farbuuswaal',
  area: 'Sättigig und Helligkeit',
  colors: 'Farbe',
  recentColors: 'Zletscht bruuchti Farbe',
  noColor: 'Kei Farb',
  apply: 'Aawände',
  cancel: 'Abbräche',
  current: 'Aktuell',
  previous: 'Vorher',
  clear: 'Lösche',
  hex: 'Hex',
  switchToSwatches: 'Farbmuschter aazeige',
  switchToArea: 'Farbflächi aazeige',
  saturation: 'Sättigig',
  brightness: 'Helligkeit',
  hue: 'Farbton',
  alpha: 'Deckchraft',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Farb',
  saturation: 'Sättigig',
  brightness: 'Helligkeit',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Farbton',
  alpha: 'Deckchraft',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Lösche',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Kei Farb',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Farbe',
  noColor: 'Kei Farb',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Sprach zu Täxt',
  start: 'Zuelose starte',
  stop: 'Zuelose beände',
  unsupported: 'Spracherkännig wird i dem Browser nöd unterstützt',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Abschicke',
});
