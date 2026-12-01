// Tongan text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const RED = 'kulokula';
const ORANGE = 'lanu moli';

const HUES: readonly (readonly [number, string])[] = [
  [15, RED],
  [45, ORANGE],
  [70, 'engeenga'],
  [100, 'engeenga mata'],
  [155, 'lanu mata'],
  [190, 'saiani'],
  [250, 'lanu moana'],
  [285, 'vāioleti'],
  [330, 'mākenita'],
  [345, 'piniki'],
  [361, RED],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? RED;

// The words that describe a color follow its name.
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'ʻataʻatā';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' fakapoʻuli ʻaupito' : l < 38 ? ' fakapoʻuli' : l > 85 ? ' maama ʻaupito' : l > 65 ? ' maama' : '';
  let name: string;
  if (l < 6) name = 'ʻuliʻuli';
  else if (l > 97) name = 'hinehina';
  else if (s < 10) name = `efuefu${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === ORANGE || hue === RED) && l < 38 && s < 85;
    name = `${brown ? 'lanu kelekele' : hue}${lightness}${s < 35 ? ', efuefu siʻi' : s > 85 ? ', ngingila' : ''}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% taʻe ʻataʻatā` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Fakamaʻa',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Fakamaʻa',
  incomplete: 'Kātaki ʻo fakakakato ʻa e mahuʻinga.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Fakalahi',
  decrement: 'Fakasiʻisiʻi',
  clear: 'Fakamaʻa',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Fakahū ʻa e mataʻitohi kotoa ʻe {0}',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Fetuʻu {0} ʻi he {1}',
  clear: 'Fakamaʻa ʻa e fakamaaka',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Siʻisiʻi taha',
  end: 'Lahi taha',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Fili pe tuku mai ha ngaahi faile',
  uploadAll: 'Hiki hake',
  clearAll: 'Fakamaʻa',
  removeFile: 'Toʻo {0}',
  cancelFile: 'Fakaʻikaiʻi {0}',
  retryFile: 'Toe feinga {0}',
  filesAdded: 'Kuo tānaki ʻa e faile ʻe {0}',
  queued: 'Mateuteu',
  uploading: 'Lolotonga hiki hake',
  uploaded: 'Kuo hiki hake',
  error: 'Naʻe ʻikai lava ʻo hiki hake',
  canceled: 'Kuo fakaʻikaiʻi',
  type: 'ʻOku ʻikai ngofua ʻa e faʻahinga faile ko ʻeni',
  tooSmall: 'Siʻi ange ʻi he {0}',
  tooLarge: 'Lahi ange ʻi he {0}',
  tooMany: 'Lahi ange ʻi he faile ʻe {0}',
  upload: 'Naʻe ʻikai lava ʻo hiki hake',
  remove: 'Naʻe ʻikai lava ʻo toʻo',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Fakamoʻoni hingoa, maha',
  signed: 'Fakamoʻoni hingoa, kuo fakamoʻoni',
  typeMode: 'Tohi ho hingoa',
  typeLabel: 'Hingoa',
  clear: 'Fakamaʻa',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Lanu',
  dialog: 'Fili lanu',
  area: 'Mālohi ʻo e lanu mo e ngingila',
  colors: 'Ngaahi lanu',
  recentColors: 'Ngaahi lanu fakamuimui',
  noColor: 'ʻIkai ha lanu',
  apply: 'Ngāueʻaki',
  cancel: 'Fakaʻikaiʻi',
  current: 'Lolotonga',
  previous: 'Kimuʻa',
  clear: 'Fakamaʻa',
  hex: 'Hekisa',
  switchToSwatches: 'Fakaʻaliʻali ʻa e ngaahi lanu',
  switchToArea: 'Fakaʻaliʻali ʻa e feituʻu lanu',
  saturation: 'Mālohi ʻo e lanu',
  brightness: 'Ngingila',
  hue: 'Lanu',
  alpha: 'ʻAlefa',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Lanu',
  saturation: 'Mālohi ʻo e lanu',
  brightness: 'Ngingila',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Lanu',
  alpha: 'ʻAlefa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Fakamaʻa',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'ʻIkai ha lanu',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Ngaahi lanu',
  noColor: 'ʻIkai ha lanu',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Lea ki he tohi',
  start: 'Kamata fanongo',
  stop: 'Taʻofi fanongo',
  unsupported: 'ʻOku ʻikai poupouʻi ʻa e ʻilo lea ʻi he palausa ko ʻeni',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'ʻAve',
});
