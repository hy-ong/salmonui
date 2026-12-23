// de text of the @salmonui/inputs families (see ../de.ts). The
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
  [15, 'Rot'],
  [45, 'Orange'],
  [70, 'Gelb'],
  [100, 'Gelbgrün'],
  [155, 'Grün'],
  [190, 'Cyan'],
  [250, 'Blau'],
  [285, 'Violett'],
  [330, 'Magenta'],
  [345, 'Rosa'],
  [361, 'Rot'],
];

/** The hue's name for the hue slider's `aria-valuetext` ("Grün"). Not exported, like `colorName`. */
const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'Rot';

/**
 * The German description of a color for `aria-valuetext` and swatch names
 * ("dunkles kräftiges Grün", "helles Grau", "transparent"). Color nouns are
 * all neuter, so the adjectives agree. Not exported: every named export of
 * this file is a catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'transparent';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'sehr dunkles ' : l < 38 ? 'dunkles ' : l > 85 ? 'sehr helles ' : l > 65 ? 'helles ' : '';
  let name: string;
  if (l < 6) name = 'Schwarz';
  else if (l > 97) name = 'Weiß';
  else if (s < 10) name = `${lightness}Grau`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'Orange' || hue === 'Rot') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'gräuliches ' : s > 85 ? 'kräftiges ' : ''}${brown ? 'Braun' : hue}`;
  }
  return color.alpha < 1 ? `${name}, Deckkraft ${Math.round(color.alpha * 100)} %` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Leeren',
  showPassword: 'Passwort anzeigen',
  search: 'Suchen',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Leeren',
  incomplete: 'Vervollständigen Sie den Wert.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Erhöhen',
  decrement: 'Verringern',
  clear: 'Leeren',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Geben Sie {0} Zeichen ein', other: 'Geben Sie alle {0} Zeichen ein' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0} von {1} Stern', other: '{0} von {1} Sternen' },
  clear: 'Bewertung löschen',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimum',
  end: 'Maximum',
  thumb: 'Wert {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Dateien auswählen oder hier ablegen',
  uploadAll: 'Hochladen',
  clearAll: 'Leeren',
  removeFile: '{0} entfernen',
  cancelFile: '{0} abbrechen',
  retryFile: '{0} erneut versuchen',
  filesAdded: { one: '{0} Datei hinzugefügt', other: '{0} Dateien hinzugefügt' },
  preparing: 'Wird verarbeitet',
  queued: 'Bereit',
  uploading: 'Wird hochgeladen',
  uploaded: 'Hochgeladen',
  error: 'Hochladen fehlgeschlagen',
  canceled: 'Abgebrochen',
  type: 'Dateityp nicht zulässig',
  tooSmall: 'Kleiner als {0}',
  tooLarge: 'Größer als {0}',
  tooMany: { one: 'Mehr als {0} Datei', other: 'Mehr als {0} Dateien' },
  upload: 'Hochladen fehlgeschlagen',
  remove: 'Entfernen fehlgeschlagen',
  previewFile: 'Vorschau von {0}',
  downloadFile: '{0} herunterladen',
  rejected: 'Datei abgelehnt',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Unterschrift, leer',
  signed: 'Unterschrift, vorhanden',
  typeMode: 'Namen eingeben',
  typeLabel: 'Name',
  clear: 'Leeren',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Farbe',
  dialog: 'Farbauswahl',
  area: 'Sättigung und Helligkeit',
  colors: 'Farben',
  recentColors: 'Zuletzt verwendete Farben',
  noColor: 'Keine Farbe',
  apply: 'Anwenden',
  cancel: 'Abbrechen',
  current: 'Aktuell',
  previous: 'Vorherige',
  clear: 'Leeren',
  hex: 'Hex',
  switchToSwatches: 'Farbfelder anzeigen',
  switchToArea: 'Farbbereich anzeigen',
  saturation: 'Sättigung',
  brightness: 'Helligkeit',
  hue: 'Farbton',
  alpha: 'Deckkraft',
  format: 'Farbformat',
  solid: 'Einfarbig',
  gradient: 'Verlauf',
  stop: 'Farbstopp {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Farbe',
  saturation: 'Sättigung',
  brightness: 'Helligkeit',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Farbton',
  alpha: 'Deckkraft',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Leeren',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Keine Farbe',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Farben',
  noColor: 'Keine Farbe',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Spracheingabe',
  start: 'Spracheingabe starten',
  stop: 'Spracheingabe beenden',
  unsupported: 'Die Spracherkennung wird in diesem Browser nicht unterstützt',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Absenden',
});
