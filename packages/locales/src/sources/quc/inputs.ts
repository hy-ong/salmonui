// K'iche' text of the @salmonui/inputs families (ALMG spelling, Guatemala).
// K'iche' has no plural forms in CLDR, and nouns after a number stay the same.

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description, in degrees. "Rax" alone is green and
// "xar" blue; purple and brown use the Spanish loans of Guatemala.
const HUES: readonly (readonly [number, string])[] = [
  [15, "kyaq"],
  [45, "q'an kyaq"],
  [70, "q'an"],
  [100, "q'an rax"],
  [155, "rax"],
  [190, "rax xar"],
  [250, "xar"],
  [285, "morado"],
  [330, "kyaq morado"],
  [345, "saq kyaq"],
  [361, "kyaq"],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? "kyaq";

/** A K'iche' description of a color for `aria-valuetext` and swatch names: lightness, saturation, then the hue. */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return "q'alaj";
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? "sib'alaj q'equm " : l < 38 ? "q'equm " : l > 85 ? "sib'alaj saq " : l > 65 ? "saq " : "";
  let name: string;
  if (l < 6) name = "q'eq";
  else if (l > 97) name = "saq";
  else if (s < 10) name = `${lightness}chaj`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === "q'an kyaq" || hue === "kyaq") && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? "chajchaj " : s > 85 ? "qas " : ""}${brown ? "café" : hue}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% man q'alaj ta` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: "Chach'aja'",
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: "Chach'aja'",
  incomplete: "Chatz'aqatisaj ri rajil.",
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: "Chatz'aqatisaj jun",
  decrement: "Chesaj jun",
  clear: "Chach'aja'",
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { other: "Chatz'ib'aj ronojel ri {0} tz'ib'" },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { other: "{0} chi kech {1} ch'umil" },
  clear: "Chach'aja' ri ch'umil",
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: "Ri ch'uti'n",
  end: "Ri nim",
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: "Chatzukuj on chaya' loq taq yakb'al",
  uploadAll: "Chajotob'a'",
  clearAll: "Chach'aja'",
  removeFile: "Chesaj: {0}",
  cancelFile: "Chaq'ata': {0}",
  retryFile: "Chatijtob'ej chik: {0}",
  filesAdded: { other: "Xtz'aqatisax {0} yakb'al" },
  queued: "Utz chik",
  uploading: "Kajotob'ax",
  uploaded: "Xjotob'ax",
  error: "Man xjotob'ax ta",
  canceled: "Xq'atik",
  type: "Man kuya' ta we uwach yakb'al ri'",
  tooSmall: "Ch'uti'n chuwach {0}",
  tooLarge: "Nim chuwach {0}",
  tooMany: { other: "K'i chuwach {0} yakb'al" },
  upload: "Man xjotob'ax ta",
  remove: "Man xesax ta",
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: "Retal b'i'aj, tolon",
  signed: "Retal b'i'aj, tz'ib'am chik",
  typeMode: "Chatz'ib'aj ab'i'",
  typeLabel: "B'i'aj",
  clear: "Chach'aja'",
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: "B'onil",
  dialog: "Cha'b'al b'onil",
  area: "Saturación xuquje' saqil",
  colors: "Taq b'onil",
  recentColors: "Taq b'onil xkoj kanoq",
  noColor: "Maj b'onil",
  apply: "Chakojo'",
  cancel: "Chaq'ata'",
  current: "Ri k'o kamik",
  previous: "Ri xik'ow",
  clear: "Chach'aja'",
  hex: "Hex",
  switchToSwatches: "Chak'utu' taq b'onil",
  switchToArea: "Chak'utu' ri k'olib'al b'onil",
  saturation: "Saturación",
  brightness: "Saqil",
  hue: "B'onil",
  alpha: "Alfa",
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: "B'onil",
  saturation: "Saturación",
  brightness: "Saqil",
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: "B'onil",
  alpha: "Alfa",
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: "Chach'aja'",
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: "Maj b'onil",
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: "Taq b'onil",
  noColor: "Maj b'onil",
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: "Tzij pa tz'ib'",
  start: "Chatikib'a' ri tatab'enik",
  stop: "Chatanab'a' ri tatab'enik",
  unsupported: "Ri retamaxik tzij man kakowin ta pa we navegador ri'",
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: "Chataqa'",
});
