// Bambara text of the @salmonui/inputs families. The `validation*` keys of
// every field are the `validation` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description in @salmonui/inputs (color.ts), in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'bilenman'],
  [45, 'lenburuɲɛ'],
  [70, 'nɛrɛmuguman'],
  [100, 'nɛrɛmuguman-binkɛnɛ'],
  [155, 'binkɛnɛman'],
  [190, 'bulaman-binkɛnɛ'],
  [250, 'bulaman'],
  [285, 'bulabilenman'],
  [330, 'bilenbulaman'],
  [345, 'bilenman jɛlen'],
  [361, 'bilenman'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'bilenman';

/**
 * A Bambara description of a color ("binkɛnɛman, a ka fin"): the modifiers
 * follow the color. Not exported: every named export of this file is a
 * catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'jɛlen';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ', a ka fin kosɛbɛ' : l < 38 ? ', a ka fin' : l > 85 ? ', a ka jɛ kosɛbɛ' : l > 65 ? ', a ka jɛ' : '';
  let name: string;
  if (l < 6) name = 'finman';
  else if (l > 97) name = 'jɛman';
  else if (s < 10) name = `buguriɲɛ${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'lenburuɲɛ' || hue === 'bilenman') && l < 38 && s < 85;
    name = `${brown ? 'bɔgɔɲɛ' : hue}${s < 35 ? ', buguriɲɛ b’a la' : s > 85 ? ', a bɛ manamana' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, jɛlenbaliya ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Saniya',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Saniya',
  incomplete: 'Aw ye hakɛ dafa.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'A bonya',
  decrement: 'A dɔgɔya',
  clear: 'Saniya',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Sɛbɛnden {0} bɛɛ sɛbɛn',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Dolo {0} ka bɔ {1} la',
  clear: 'Dolow bɔ',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Dɔgɔman laban',
  end: 'Bonman laban',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Fisiyew ɲini walima k’u bila yan',
  uploadAll: 'A ci',
  clearAll: 'Saniya',
  removeFile: 'Bɔ: {0}',
  cancelFile: 'Dabila: {0}',
  retryFile: 'A kɔrɔbɔ tugun: {0}',
  filesAdded: 'Fisiye {0} farala a kan',
  queued: 'A labɛnnen don',
  uploading: 'A bɛ ka ci',
  uploaded: 'A cira',
  error: 'Cili ma ɲɛ',
  canceled: 'A dabilara',
  type: 'Fisiye suguya in ma sɔn',
  tooSmall: 'A ka dɔgɔ ni {0} ye',
  tooLarge: 'A ka bon ni {0} ye',
  tooMany: 'Fisiye ka ca ni {0} ye',
  upload: 'Cili ma ɲɛ',
  remove: 'Bɔli ma ɲɛ',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Bolonɔ, lankolon',
  signed: 'Bolonɔ, a bilara',
  typeMode: 'I tɔgɔ sɛbɛn',
  typeLabel: 'Tɔgɔ',
  clear: 'Saniya',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Ɲɛ',
  dialog: 'Ɲɛ sugandilan',
  area: 'Ɲɛ fanga ni yeelen',
  colors: 'Ɲɛw',
  recentColors: 'Ɲɛ kɔsalenw',
  noColor: 'Ɲɛ si tɛ',
  apply: 'A waleya',
  cancel: 'Dabila',
  current: 'Sisan ta',
  previous: 'Kɔrɔ ta',
  clear: 'Saniya',
  hex: 'Hex',
  switchToSwatches: 'Ɲɛ kɛsuw jira',
  switchToArea: 'Ɲɛ yɔrɔ jira',
  saturation: 'Ɲɛ fanga',
  brightness: 'Yeelen',
  hue: 'Ɲɛ suguya',
  alpha: 'Jɛlenbaliya',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Ɲɛ',
  saturation: 'Ɲɛ fanga',
  brightness: 'Yeelen',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Ɲɛ suguya',
  alpha: 'Jɛlenbaliya',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Saniya',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Ɲɛ si tɛ',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Ɲɛw',
  noColor: 'Ɲɛ si tɛ',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Kuma ka kɛ sɛbɛn ye',
  start: 'Lamɛnni daminɛ',
  stop: 'Lamɛnni jɔ',
  unsupported: 'Kuma dɔnni tɛ sɔrɔ nin wɛbu lajɛlan kɔnɔ',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'A ci',
});
