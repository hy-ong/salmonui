// Oromo (Qubee) text of the @salmonui/inputs families. A noun stays the same
// after a number, so the counts are single sentences.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'diimaa'],
  [45, 'burtukaanaa'],
  [70, 'keelloo'],
  [100, 'keelloo magariisa'],
  [155, 'magariisa'],
  [190, 'halluu samii'],
  [250, 'cuquliisa'],
  [285, 'diimaa-cuquliisa'],
  [330, 'maajantaa'],
  [345, 'roozii'],
  [361, 'diimaa'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'diimaa';

/** Shade words follow the color ("cuquliisa daalachaa’aa dukkanaa’aa"). */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'kan keessa mul’atu';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' baay’ee dukkanaa’aa' : l < 38 ? ' dukkanaa’aa' : l > 85 ? ' baay’ee ifaa' : l > 65 ? ' ifaa' : '';
  let name: string;
  if (l < 6) name = 'gurraacha';
  else if (l > 97) name = 'adii';
  else if (s < 10) name = `daalacha${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'burtukaanaa' || hue === 'diimaa') && l < 38 && s < 85;
    name = `${brown ? 'magaala' : hue}${s < 35 ? ' daalachaa’aa' : s > 85 ? ' calaqqisaa' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, dimmina ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Haqi',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Haqi',
  incomplete: 'Maaloo gatii guutuu galchi.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Dabali',
  decrement: 'Hir’isi',
  clear: 'Haqi',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Qubee {0} hunda galchi',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Urjii {1} keessaa {0}',
  clear: 'Sadarkaa haqi',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Xiqqaa',
  end: 'Guddaa',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Faayilota barbaadi ykn as gad dhiisi',
  uploadAll: 'Ol-feessi',
  clearAll: 'Haqi',
  removeFile: 'Haqi: {0}',
  cancelFile: 'Dhiisi: {0}',
  retryFile: 'Irra deebi’ii yaali: {0}',
  filesAdded: 'Faayila {0} dabalame',
  queued: 'Qophaa’eera',
  uploading: 'Ol-feeffamaa jira',
  uploaded: 'Ol-feeffame',
  error: 'Ol-feessuun hin milkoofne',
  canceled: 'Dhiifame',
  type: 'Gosni faayilaa kun hin hayyamamu',
  tooSmall: '{0} irra xiqqaa',
  tooLarge: '{0} irra guddaa',
  tooMany: 'Faayila {0} caala',
  upload: 'Ol-feessuun hin milkoofne',
  remove: 'Haquun hin milkoofne',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Mallattoo, duwwaa',
  signed: 'Mallattoo, mallatteeffame',
  typeMode: 'Maqaa kee barreessi',
  typeLabel: 'Maqaa',
  clear: 'Haqi',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Halluu',
  dialog: 'Filataa halluu',
  area: 'Cimina halluu fi ifa',
  colors: 'Halluuwwan',
  recentColors: 'Halluuwwan dhiyoo',
  noColor: 'Halluu hin qabu',
  apply: 'Hojiirra oolchi',
  cancel: 'Dhiisi',
  current: 'Ammaa',
  previous: 'Kan duraa',
  clear: 'Haqi',
  hex: 'Heksaa',
  switchToSwatches: 'Fakkeenya halluu agarsiisi',
  switchToArea: 'Naannoo halluu agarsiisi',
  saturation: 'Cimina halluu',
  brightness: 'Ifa',
  hue: 'Bifa halluu',
  alpha: 'Alfaa',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Halluu',
  saturation: 'Cimina halluu',
  brightness: 'Ifa',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Bifa halluu',
  alpha: 'Alfaa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Haqi',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Halluu hin qabu',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Halluuwwan',
  noColor: 'Halluu hin qabu',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Sagalee gara barreeffamaatti',
  start: 'Dhaggeeffachuu jalqabi',
  stop: 'Dhaggeeffachuu dhaabi',
  unsupported: 'Sagalee beekuun biraawzara kana irratti hin deeggaramu',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Ergi',
});
