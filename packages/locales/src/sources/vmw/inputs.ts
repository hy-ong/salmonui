// Makhuwa text of the @salmonui/inputs families. Hue names are mostly
// Portuguese loans ("verdi", "aazuli"); black, white and red are Makhuwa.
// Modifiers follow the hue ("verdi eskuru yoolipa").
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description in @salmonui/inputs (color.ts), in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'yooxeerya'],
  [45, 'laranxa'],
  [70, 'amarelu'],
  [100, 'amarelu-verdi'],
  [155, 'verdi'],
  [190, 'sianu'],
  [250, 'aazuli'],
  [285, 'roxu'],
  [330, 'majenta'],
  [345, 'roosa'],
  [361, 'yooxeerya'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'yooxeerya';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'transparenti';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'eskuru vanceene' : l < 38 ? 'eskuru' : l > 85 ? 'klaru vanceene' : l > 65 ? 'klaru' : '';
  let name: string;
  if (l < 6) name = 'yoottiyana';
  else if (l > 97) name = 'yoottela';
  else if (s < 10) name = ['sinzentu', lightness].filter(Boolean).join(' ');
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'laranxa' || hue === 'yooxeerya') && l < 38 && s < 85;
    name = [brown ? 'kastanyu' : hue, lightness, s < 35 ? 'yookhweya' : s > 85 ? 'yoolipa' : ''].filter(Boolean).join(' ');
  }
  return color.alpha < 1 ? `${name}, eopasidaadi ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Otteeliha',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Otteeliha',
  incomplete: 'Mumalihe evalori.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Otepiha',
  decrement: 'Ovukula',
  clear: 'Otteeliha',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { other: 'Mulepe iletra sotheene: {0}' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { other: 'Itheneeri {0} mwa {1}' },
  clear: 'Otteeliha itheneeri',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Yaamukhaani',
  end: 'Yuulupale',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Othanla wala ohela ifixeyiru',
  uploadAll: 'Okarekari',
  clearAll: 'Otteeliha',
  removeFile: 'Okumiha {0}',
  cancelFile: 'Ohiya {0}',
  retryFile: 'Oweherera tho {0}',
  filesAdded: { other: 'Ifixeyiru soohelihiwa: {0}' },
  queued: 'Yoolokiheriwa',
  uploading: 'Okarekari',
  uploaded: 'Yookarekariwa',
  error: 'Erru mu okarekari',
  canceled: 'Yoohiyiwa',
  type: 'Mukhalelo wa efixeyiru ola khonaphaveleya',
  tooSmall: 'Yaamukhaani ovikana {0}',
  tooLarge: 'Yuulupale ovikana {0}',
  tooMany: { other: 'Ifixeyiru sinceene ovikana {0}' },
  upload: 'Erru mu okarekari',
  remove: 'Erru mu okumiha',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Esinatura: khivo etthu',
  signed: 'Esinatura: yoolepiwa',
  typeMode: 'Mulepe nsina nanyu',
  typeLabel: 'Nsina',
  clear: 'Otteeliha',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Ekoru',
  dialog: 'Othanla ekoru',
  area: 'Esaturasau ni ebrilyu',
  colors: 'Ikoru',
  recentColors: 'Ikoru sa vano',
  noColor: 'Khivo ekoru',
  apply: 'Waplikari',
  cancel: 'Ohiya',
  current: 'Ya vano',
  previous: 'Evinre',
  clear: 'Otteeliha',
  hex: 'Ekoodigu hex',
  switchToSwatches: 'Wooniherya ikoru sooreheriwa',
  switchToArea: 'Wooniherya mpantta wa ikoru',
  saturation: 'Esaturasau',
  brightness: 'Ebrilyu',
  hue: 'Mukhalelo wa ekoru',
  alpha: 'Alfa',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Ekoru',
  saturation: 'Esaturasau',
  brightness: 'Ebrilyu',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Mukhalelo wa ekoru',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Otteeliha',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Khivo ekoru',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Ikoru',
  noColor: 'Khivo ekoru',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Olavula okhala masu',
  start: 'Opacerya wiiwa',
  stop: 'Wiimiha wiiwa',
  unsupported: 'Osuwela olavula khonniphwanyaneya mu browser ela',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Orumiha',
});
