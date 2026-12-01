// Maltese text of the @salmonui/inputs families. The `validation*` keys of
// every field are the `validation` family (./core.ts).
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description in @salmonui/inputs (color.ts), in
// degrees. The names are masculine, agreeing with "kulur".
const HUES: readonly (readonly [number, string])[] = [
  [15, 'aħmar'],
  [45, 'oranġjo'],
  [70, 'isfar'],
  [100, 'aħdar fl-isfar'],
  [155, 'aħdar'],
  [190, 'ċjan'],
  [250, 'blu'],
  [285, 'vjola'],
  [330, 'maġenta'],
  [345, 'roża'],
  [361, 'aħmar'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'aħmar';

/** A Maltese description of a color: the hue, then the saturation and the lightness ("aħdar qawwi skur"). */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'trasparenti';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' skur ħafna' : l < 38 ? ' skur' : l > 85 ? ' ċar ħafna' : l > 65 ? ' ċar' : '';
  let name: string;
  if (l < 6) name = 'iswed';
  else if (l > 97) name = 'abjad';
  else if (s < 10) name = `griż${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'oranġjo' || hue === 'aħmar') && l < 38 && s < 85;
    name = `${brown ? 'kannella' : hue}${s < 35 ? ' mitfi' : s > 85 ? ' qawwi' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, opaċità ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Battal',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Battal',
  incomplete: 'Imla l-valur kollu.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Żid',
  decrement: 'Naqqas',
  clear: 'Battal',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Daħħal il-karattri kollha ({0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: {
    one: '{0} minn {1} stilla',
    two: '{0} minn {1} stilel',
    few: '{0} minn {1} stilel',
    many: '{0} minn {1} stilla',
    other: '{0} minn {1} stilla',
  },
  clear: 'Neħħi l-klassifikazzjoni',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimu',
  end: 'Massimu',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Agħżel jew kaxkar fajls hawn',
  uploadAll: 'Tella’',
  clearAll: 'Battal',
  removeFile: 'Neħħi: {0}',
  cancelFile: 'Ikkanċella: {0}',
  retryFile: 'Erġa’ pprova: {0}',
  filesAdded: 'Fajls miżjuda: {0}',
  queued: 'Lest',
  uploading: 'Qed jittella’',
  uploaded: 'Imtella’',
  error: 'It-tlugħ falla',
  canceled: 'Ikkanċellat',
  type: 'Tip ta’ fajl mhux permess',
  tooSmall: 'Iżgħar minn {0}',
  tooLarge: 'Akbar minn {0}',
  tooMany: {
    one: 'Aktar minn {0} fajl',
    two: 'Aktar minn {0} fajls',
    few: 'Aktar minn {0} fajls',
    many: 'Aktar minn {0} fajl',
    other: 'Aktar minn {0} fajl',
  },
  upload: 'It-tlugħ falla',
  remove: 'It-tneħħija falliet',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Firma, vojta',
  signed: 'Firma, iffirmata',
  typeMode: 'Ikteb ismek',
  typeLabel: 'Isem',
  clear: 'Battal',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Kulur',
  dialog: 'Selettur tal-kulur',
  area: 'Saturazzjoni u luminożità',
  colors: 'Kuluri',
  recentColors: 'Kuluri reċenti',
  noColor: 'Ebda kulur',
  apply: 'Applika',
  cancel: 'Ikkanċella',
  current: 'Kurrenti',
  previous: 'Preċedenti',
  clear: 'Battal',
  hex: 'Hex',
  switchToSwatches: 'Uri l-kampjuni',
  switchToArea: 'Uri ż-żona tal-kulur',
  saturation: 'Saturazzjoni',
  brightness: 'Luminożità',
  hue: 'Lewn',
  alpha: 'Alfa',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Kulur',
  saturation: 'Saturazzjoni',
  brightness: 'Luminożità',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Lewn',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Battal',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Ebda kulur',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Kuluri',
  noColor: 'Ebda kulur',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Diskors għal test',
  start: 'Ibda s-smigħ',
  stop: 'Waqqaf is-smigħ',
  unsupported: 'L-għarfien tad-diskors mhuwiex appoġġat f’dan il-brawżer',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Ibgħat',
});
