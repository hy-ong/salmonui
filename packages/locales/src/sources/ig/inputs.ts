// Igbo text of the @salmonui/inputs families. The `validation*` keys of every
// field are the `validation` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description in @salmonui/inputs (color.ts), in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'uhie'],
  [45, 'oroma'],
  [70, 'edo'],
  [100, 'edo na ndụ ndụ'],
  [155, 'ndụ ndụ'],
  [190, 'anụnụ anụnụ na ndụ ndụ'],
  [250, 'anụnụ anụnụ'],
  [285, 'odo odo'],
  [330, 'odo odo na uhie'],
  [345, 'pinki'],
  [361, 'uhie'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'uhie';

/**
 * An Igbo description of a color ("ndụ ndụ, na-egbuke egbuke, gbara
 * ọchịchịrị"): the modifiers follow the color. Not exported: every named
 * export of this file is a catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'a na-ahụ gabiga ya';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ', gbara oke ọchịchịrị' : l < 38 ? ', gbara ọchịchịrị' : l > 85 ? ', chara nnọọ ọcha ọcha' : l > 65 ? ', chara ọcha ọcha' : '';
  let name: string;
  if (l < 6) name = 'oji';
  else if (l > 97) name = 'ọcha';
  else if (s < 10) name = `ntụ ntụ${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'oroma' || hue === 'uhie') && l < 38 && s < 85;
    name = `${brown ? 'aja aja' : hue}${s < 35 ? ', yiri ntụ ntụ' : s > 85 ? ', na-egbuke egbuke' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, ike mkpuchi ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Kpochapụ',
  showPassword: 'Gosi okwuntughe',
  search: 'Chọọ',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Kpochapụ',
  incomplete: 'Biko dejupụta uru a.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Mụbaa',
  decrement: 'Belata',
  clear: 'Kpochapụ',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Tinye mkpụrụ edemede {0} niile',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Kpakpando {0} n’ime {1}',
  clear: 'Kpochapụ akara e nyere',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Nke kacha nta',
  end: 'Nke kacha ukwuu',
  thumb: 'Uru {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Chọọ faịlụ ma ọ bụ dọbata ha ebe a',
  uploadAll: 'Bulite',
  clearAll: 'Kpochapụ',
  removeFile: 'Wepụ {0}',
  cancelFile: 'Kagbuo {0}',
  retryFile: 'Nwaa {0} ọzọ',
  filesAdded: 'E tinyela faịlụ {0}',
  preparing: 'Na-ahazi',
  queued: 'Ọ dị njikere',
  uploading: 'Na-ebulite',
  uploaded: 'E bulitela ya',
  error: 'Mbulite dara',
  canceled: 'A kagbuola ya',
  type: 'A naghị anabata ụdị faịlụ a',
  tooSmall: 'O rughị {0}',
  tooLarge: 'Ọ karịrị {0}',
  tooMany: 'Ha karịrị faịlụ {0}',
  upload: 'Mbulite dara',
  remove: 'Mwepụ dara',
  previewFile: 'Hụchaa {0}',
  downloadFile: 'Budata {0}',
  rejected: 'A jụrụ faịlụ ahụ',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Mbinye aka, e binyebeghị aka',
  signed: 'Mbinye aka, e binyela aka',
  typeMode: 'Pịnye aha gị',
  typeLabel: 'Aha',
  clear: 'Kpochapụ',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Agba',
  dialog: 'Ihe e ji ahọrọ agba',
  area: 'Njupụta agba na nchapụta',
  colors: 'Agba dị iche iche',
  recentColors: 'Agba e ji mee ihe n’oge na-adịbeghị anya',
  noColor: 'E nweghị agba',
  apply: 'Tinye n’ọrụ',
  cancel: 'Kagbuo',
  current: 'Nke ugbu a',
  previous: 'Nke mbụ',
  clear: 'Kpochapụ',
  hex: 'Hex',
  switchToSwatches: 'Gosi agba a kwadebere',
  switchToArea: 'Gosi ebe a na-ahọrọ agba',
  saturation: 'Njupụta agba',
  brightness: 'Nchapụta',
  hue: 'Ụdị agba',
  alpha: 'Ike mkpuchi',
  format: 'Usoro agba',
  solid: 'Otu agba',
  gradient: 'Ngwakọta agba',
  stop: 'Ebe nkwụsị agba {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Agba',
  saturation: 'Njupụta agba',
  brightness: 'Nchapụta',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Ụdị agba',
  alpha: 'Ike mkpuchi',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Kpochapụ',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'E nweghị agba',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Agba dị iche iche',
  noColor: 'E nweghị agba',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Okwu ka ọ bụrụ ederede',
  start: 'Malite ige ntị',
  stop: 'Kwụsị ige ntị',
  unsupported: 'Ihe nchọgharị a anaghị akwado ịmata okwu ọnụ',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Nyefee',
});
