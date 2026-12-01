// Konkani (Latin, Romi Konknni) text of the @salmonui/inputs families.

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Masculine forms, which agree with "rong" (color).
const HUES: readonly (readonly [number, string])[] = [
  [15, 'tambddo'],
  [45, 'naringi'],
  [70, 'holduvo'],
  [100, 'holduvo-pachvo'],
  [155, 'pachvo'],
  [190, 'nillo-pachvo'],
  [250, 'nillo'],
  [285, 'zambllo'],
  [330, 'mejenta'],
  [345, 'gulabi'],
  [361, 'tambddo'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'tambddo';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'parodorxok';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'khub goddod ' : l < 38 ? 'goddod ' : l > 85 ? 'khub fiko ' : l > 65 ? 'fiko ' : '';
  let name: string;
  if (l < 6) name = 'kallo';
  else if (l > 97) name = 'dhovo';
  else if (s < 10) name = `${lightness}kordo`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'naringi' || hue === 'tambddo') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'kordsor ' : s > 85 ? 'zhogzhogit ' : ''}${brown ? 'topkiri' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% oparodorxok` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Pusat',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Pusat',
  incomplete: 'Mol puray bhorat.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Vaddoyat',
  decrement: 'Unnem korat',
  clear: 'Pusat',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: '{0} okxor boroyat', other: 'Soglim {0} okxoram boroyat' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{1} poikim {0} nokhetram',
  clear: 'Manankon pusat',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Unneant unnem',
  end: 'Choddant chodd',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Faili sodat vo hanga soddat',
  uploadAll: 'Aplod korat',
  clearAll: 'Pusat',
  removeFile: 'Kaddat: {0}',
  cancelFile: 'Rodd korat: {0}',
  retryFile: 'Porot yotn korat: {0}',
  filesAdded: { one: '{0} fail zoddli', other: '{0} faili zoddleo' },
  queued: 'Toiar',
  uploading: 'Aplod zata',
  uploaded: 'Aplod zali',
  error: 'Aplod zaunk na',
  canceled: 'Rodd keli',
  type: 'Hea prokarchea faileak porvangi na',
  tooSmall: '{0} poros lhan',
  tooLarge: '{0} poros vhodd',
  tooMany: { one: '{0} poros chodd faili', other: '{0} poros chodd faili' },
  upload: 'Aplod zaunk na',
  remove: 'Kaddunk zalem na',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Sohi, rikami',
  signed: 'Sohi, kelea',
  typeMode: 'Tumchem nanv boroyat',
  typeLabel: 'Nanv',
  clear: 'Pusat',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Rong',
  dialog: 'Rong vinchpachem sadhon',
  area: 'Rongachi dattai ani uzvadd',
  colors: 'Rong',
  recentColors: 'Halinch vaporlele rong',
  noColor: 'Rong na',
  apply: 'Lagu korat',
  cancel: 'Rodd korat',
  current: 'Soddeacho',
  previous: 'Adlo',
  clear: 'Pusat',
  hex: 'Heks',
  switchToSwatches: 'Rongache nomune dakhoyat',
  switchToArea: 'Rongachem khetr dakhoyat',
  saturation: 'Rongachi dattai',
  brightness: 'Uzvadd',
  hue: 'Rongachhotta',
  alpha: 'Alfa',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Rong',
  saturation: 'Rongachi dattai',
  brightness: 'Uzvadd',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Rongachhotta',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Pusat',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Rong na',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Rong',
  noColor: 'Rong na',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Ulovop mozkurant bodlop',
  start: 'Aikunk suru korat',
  stop: 'Aikop thamboyat',
  unsupported: 'Hea browserant ulovop ollkhupachi suvidha na',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Sador korat',
});
