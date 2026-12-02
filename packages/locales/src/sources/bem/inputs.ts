// Bemba (Ichibemba) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read. */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Color names are written as `ilangi` (class 5) phrases; the modifiers follow.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'ilangi lya kashika'],
  [45, 'ilangi lya olenji'],
  [70, 'ilangi lya kasuba'],
  [100, 'ilangi lya kasuba na katapa'],
  [155, 'ilangi lya katapa'],
  [190, 'ilangi lya bululu na katapa'],
  [250, 'ilangi lya bululu'],
  [285, 'ilangi lya pepo'],
  [330, 'ilangi lya pepo na kashika'],
  [345, 'ilangi lya pinki'],
  [361, 'ilangi lya kashika'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'ilangi lya kashika';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'ilangi lya kumonekamo';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ', ilyafiita sana' : l < 38 ? ', ilyafiita' : l > 85 ? ', ilyabuuta sana' : l > 65 ? ', ilyabuuta' : '';
  let name: string;
  if (l < 6) name = 'ilangi lya fiita';
  else if (l > 97) name = 'ilangi lya buuta';
  else if (s < 10) name = `ilangi lya mito${lightness}`;
  else {
    // Hue ranges below 45 and from 345 are orange and red.
    const brown = (color.hue < 45 || color.hue >= 345) && l < 38 && s < 85;
    name = `${brown ? 'ilangi lya bulaundi' : hueName(color.hue)}${s < 35 ? ', ilyasanshiwa na mito' : s > 85 ? ', ilyakosa' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, ukufimba ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Fufuta',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Fufuta',
  incomplete: 'Napapata, pwisheni ukulemba umutengo.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Lundapo',
  decrement: 'Cefyako',
  clear: 'Fufuta',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Lembeni ilembo {0}', other: 'Lembeni amalembo yonse {0}' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: 'Intanda {0} pa {1}', other: 'Intanda {0} pa {1}' },
  clear: 'Fufuta ukupima',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Ukucepesha',
  end: 'Ukucilisha',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Fwaya nangu ponesha amafaili',
  uploadAll: 'Tuma',
  clearAll: 'Fufuta',
  removeFile: 'Fumyapo: {0}',
  cancelFile: 'Leka: {0}',
  retryFile: 'Eshapo na kabili: {0}',
  filesAdded: { one: 'Ifaili {0} lyalundwapo', other: 'Amafaili yalundwapo: {0}' },
  queued: 'Fyaipekanya',
  uploading: 'Cilatumwa',
  uploaded: 'Catumwa',
  error: 'Ukutuma kwafilwa',
  canceled: 'Calekwa',
  type: 'Uyu musango wa faili tausuminishiwa',
  tooSmall: 'Linono ukucila {0}',
  tooLarge: 'Likulu ukucila {0}',
  tooMany: { one: 'Amafaili yacila pali {0}', other: 'Amafaili yacila pali {0}' },
  upload: 'Ukutuma kwafilwa',
  remove: 'Ukufumyapo kwafilwa',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Ukusaina, tapali icili mo',
  signed: 'Ukusaina, casainwa',
  typeMode: 'Lemba ishina lyobe',
  typeLabel: 'Ishina',
  clear: 'Fufuta',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Ilangi',
  dialog: 'Ica kusalilako ilangi',
  area: 'Ukukosa kwa langi no kubeleka',
  colors: 'Amalangi',
  recentColors: 'Amalangi ya nomba line',
  noColor: 'Tapali ilangi',
  apply: 'Bomfya',
  cancel: 'Leka',
  current: 'Ilya nomba',
  previous: 'Ilyapitile',
  clear: 'Fufuta',
  hex: 'Hex',
  switchToSwatches: 'Langa amalangi ayaipekanya',
  switchToArea: 'Langa icifulo ca malangi',
  saturation: 'Ukukosa kwa langi',
  brightness: 'Ukubeleka',
  hue: 'Ilangi',
  alpha: 'Ukufimba',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Ilangi',
  saturation: 'Ukukosa kwa langi',
  brightness: 'Ukubeleka',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Ilangi',
  alpha: 'Ukufimba',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Fufuta',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Tapali ilangi',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Amalangi',
  noColor: 'Tapali ilangi',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Ukulanda ukuba amalembo',
  start: 'Tampa ukukutika',
  stop: 'Lekesha ukukutika',
  unsupported: 'Ukwishiba amashiwi ayalandwa tacabomba muli iyi browser',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Tuma',
});
