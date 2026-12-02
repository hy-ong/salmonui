// Zarma (Zarmaciine) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read. */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hues without a basic Zarma color word are named "<thing> kuuri" (the color of the thing).
const HUES: readonly (readonly [number, string])[] = [
  [15, 'ciray'],
  [45, 'lemu kuuri'],
  [70, 'wura kuuri'],
  [100, 'wura kuuri nda tuuri kuuri'],
  [155, 'tuuri kuuri'],
  [190, 'hari kuuri'],
  [250, 'beene kuuri'],
  [285, 'bi-ciray'],
  [330, 'majenta'],
  [345, 'ciray-kaaray'],
  [361, 'ciray'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'ciray';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'kaŋ si cebe';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ', kubay gumo' : l < 38 ? ', kubay' : l > 85 ? ', annura gumo' : l > 65 ? ', annura' : '';
  let name: string;
  if (l < 6) name = 'bi';
  else if (l > 97) name = 'kaaray';
  else if (s < 10) name = `boosu kuuri${lightness}`;
  else {
    // Hue ranges below 45 and from 345 are orange and red.
    const brown = (color.hue < 45 || color.hue >= 345) && l < 38 && s < 85;
    name = `${brown ? 'laabu kuuri' : hueName(color.hue)}${s < 35 ? ', a gaabo kayna' : s > 85 ? ', a gaabo gumo' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, a ga cebe ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Tuusu',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Tuusu',
  incomplete: 'Ni ma darza kulu toonandi.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Tonton',
  decrement: 'Zabu',
  clear: 'Tuusu',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Harfu kulu hantum: {0}',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Handariyaŋ {0} / {1}',
  clear: 'Neesiyaŋ tuusu',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Kaŋ ga kayna kulu',
  end: 'Kaŋ ga beeri kulu',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Fisiye ceeci wala a jisi neewo',
  uploadAll: 'Kaarandi',
  clearAll: 'Tuusu',
  removeFile: 'Kaa: {0}',
  cancelFile: 'Naŋ: {0}',
  retryFile: 'Tee koyne: {0}',
  filesAdded: 'Fisiye kaŋ i tonton: {0}',
  queued: 'A soola',
  uploading: 'A go ga kaarandi',
  uploaded: 'A kaarandi',
  error: 'Kaarandiyaŋ mana hin',
  canceled: 'I n’a naŋ',
  type: 'Fisiye dumi woo, i mana a yadda',
  tooSmall: 'A kayna nda {0}',
  tooLarge: 'A beeri nda {0}',
  tooMany: 'Fisiye kaŋ ga beeri: {0}',
  upload: 'Kaarandiyaŋ mana hin',
  remove: 'Kaayaŋ mana hin',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Kambe-hantumi, koonu',
  signed: 'Kambe-hantumi, a hantum',
  typeMode: 'Ni maa hantum',
  typeLabel: 'Maa',
  clear: 'Tuusu',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Kuuri',
  dialog: 'Kuuri suubayaŋ',
  area: 'Kuuri gaabi nda annura',
  colors: 'Kuuriyaŋ',
  recentColors: 'Kuuri kaŋ i suuba sohõ',
  noColor: 'Kuuri kulu si no',
  apply: 'Dam',
  cancel: 'Naŋ',
  current: 'Sohõ wane',
  previous: 'Jina wane',
  clear: 'Tuusu',
  hex: 'Hex',
  switchToSwatches: 'Kuuri kusey cebe',
  switchToArea: 'Kuuri nangu cebe',
  saturation: 'Kuuri gaabi',
  brightness: 'Annura',
  hue: 'Kuuri',
  alpha: 'Alfa',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Kuuri',
  saturation: 'Kuuri gaabi',
  brightness: 'Annura',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Kuuri',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Tuusu',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Kuuri kulu si no',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Kuuriyaŋ',
  noColor: 'Kuuri kulu si no',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Jinde ka ciya hantumi',
  start: 'Hanga jeeri sintin',
  stop: 'Hanga jeeri kayandi',
  unsupported: 'Jinde bayyaŋ si no internet gunajinay woo ra',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Sanba',
});
