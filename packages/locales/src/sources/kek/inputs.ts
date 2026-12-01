// Q'eqchi' text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const RED = 'kaq';
const ORANGE = 'naranx';

const HUES: readonly (readonly [number, string])[] = [
  [15, RED],
  [45, ORANGE],
  [70, "q'an"],
  [100, "q'an rax"],
  [155, 'rax'],
  [190, 'siaan'],
  [250, 'asul'],
  [285, 'moraad'],
  [330, 'majenta'],
  [345, 'rosaad'],
  [361, RED],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? RED;

// The words that describe a color follow its name.
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'saqen';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? " jwal q'eq" : l < 38 ? " q'eq" : l > 85 ? ' jwal saq' : l > 65 ? ' saq' : '';
  let name: string;
  if (l < 6) name = "q'eq";
  else if (l > 97) name = 'saq';
  else if (s < 10) name = `chamuch${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === ORANGE || hue === RED) && l < 38 && s < 85;
    name = `${brown ? 'kaaf' : hue}${lightness}${s < 35 ? ', chamuchil' : s > 85 ? ', kaw ru' : ''}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% ink'a' saqen` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: "Saqob'resi",
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: "Saqob'resi",
  incomplete: "Tz'aqob'resi li tzaq.",
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: "Tz'aqob'resi",
  decrement: "Kach'inob'resi",
  clear: "Saqob'resi",
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: "Tz'iib'a chixjunil li {0} tz'iib'",
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: "{0} / {1} ch'ub'",
  clear: "Saqob'resi li xtzaq",
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: "Jwal kach'in",
  end: 'Jwal nim',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: "Sik' hu malaj k'e arin",
  uploadAll: 'Taqsi',
  clearAll: "Saqob'resi",
  removeFile: 'Isi {0}',
  cancelFile: "Kanab' {0}",
  retryFile: "Yal wi' chik {0}",
  filesAdded: "Xtz'aqob'resiik {0} hu",
  queued: "Kawresinb'il",
  uploading: 'Yook chi taqsink',
  uploaded: 'Ak xtaqsiik',
  error: "Ink'a' xtaqsiik",
  canceled: "Xkanab'aak",
  type: "Ink'a' naru li ch'ol hu a'in",
  tooSmall: "Kach'in chiru {0}",
  tooLarge: 'Nim chiru {0}',
  tooMany: "K'iila chiru {0} hu",
  upload: "Ink'a' xtaqsiik",
  remove: "Ink'a' xisiik",
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: "Fiirm, maak'a'",
  signed: 'Fiirm, ak xfiirmaak',
  typeMode: "Tz'iib'a laak'ab'a'",
  typeLabel: "K'ab'a'",
  clear: "Saqob'resi",
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: "B'onol",
  dialog: "Sik'leb' re b'onol",
  area: "Xkawil ut xlemtz'unkil",
  colors: "B'onol",
  recentColors: "B'onol k'anjelasinb'il anajwan",
  noColor: "Maak'a' b'onol",
  apply: "K'anjelasi",
  cancel: "Kanab'",
  current: 'Anajwan',
  previous: "Xnume'",
  clear: "Saqob'resi",
  hex: 'HEX',
  switchToSwatches: "K'utb'esi li b'onol",
  switchToArea: "K'utb'esi xna'aj li b'onol",
  saturation: 'Xkawil',
  brightness: "Xlemtz'unkil",
  hue: "Xch'ol li b'onol",
  alpha: 'Saqenil',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: "B'onol",
  saturation: 'Xkawil',
  brightness: "Xlemtz'unkil",
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: "Xch'ol li b'onol",
  alpha: 'Saqenil',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: "Saqob'resi",
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: "Maak'a' b'onol",
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: "B'onol",
  noColor: "Maak'a' b'onol",
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: "Aatin chi tz'iib'",
  start: "Tikib' ab'ink",
  stop: "Xaqab' ab'ink",
  unsupported: "Ink'a' naru li aatin chi tz'iib' sa' li navegador a'in",
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Taqla',
});
