// Ewe text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'dzẽ'],
  [45, 'aŋuti-amadede'],
  [70, 'aŋɔ'],
  [100, 'aŋɔ-gbemaʋu'],
  [155, 'gbemaʋu'],
  [190, 'blɔ-gbemaʋu'],
  [250, 'blɔ'],
  [285, 'blɔ-dzẽ'],
  [330, 'dzẽ-blɔ'],
  [345, 'dzẽ-ɣi'],
  [361, 'dzẽ'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'dzẽ';

// The descriptions follow the color name as relative clauses.
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'si wokpɔa nu to eme';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' si do viviti ŋutɔ' : l < 38 ? ' si do viviti' : l > 85 ? ' si klẽ ŋutɔ' : l > 65 ? ' si klẽ' : '';
  let name: string;
  if (l < 6) name = 'yibɔ';
  else if (l > 97) name = 'ɣi';
  else if (s < 10) name = `ɣi-yibɔ${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (color.hue < 45 || color.hue >= 345) && l < 38 && s < 85;
    name = `${brown ? 'ƒuƒui' : hue}${lightness}${s < 35 ? ', ɣi-yibɔ le eme' : s > 85 ? ', edze ƒã' : ''}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% mekpɔa nu to eme o` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Klɔ ɖa',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Klɔ ɖa',
  incomplete: 'Taflatse, wu asixɔxɔ la nu.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Dzi edzi',
  decrement: 'Ɖe edzi kpɔtɔ',
  clear: 'Klɔ ɖa',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Ŋlɔ ŋɔŋlɔdzesi {0} la katã',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0} le ɣletivi ɖeka me', other: '{0} le ɣletivi {1} me' },
  clear: 'Klɔ dzidzenu ɖa',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Suetɔ',
  end: 'Gãtɔ',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Di nuŋlɔɖiwo alo tsɔ wo da ɖe afi sia',
  uploadAll: 'Ɖo wo ɖa',
  clearAll: 'Klɔ ɖa',
  removeFile: 'Ɖe {0} ɖa',
  cancelFile: 'Ɖe asi le {0} ŋu',
  retryFile: 'Gbugbɔ te {0} kpɔ',
  filesAdded: { one: 'Wotsɔ nuŋlɔɖi ɖeka kpe ɖe eŋu', other: 'Wotsɔ nuŋlɔɖi {0} kpe ɖe eŋu' },
  queued: 'Esɔ gbe',
  uploading: 'Ele eɖom ɖa',
  uploaded: 'Woɖoe ɖa',
  error: 'Ɖoɖo ɖa medze edzi o',
  canceled: 'Woɖe asi le eŋu',
  type: 'Womeɖe mɔ na nuŋlɔɖi ƒomevi sia o',
  tooSmall: 'Ele sue wu {0}',
  tooLarge: 'Elolo wu {0}',
  tooMany: { one: 'Nuŋlɔɖiwo sɔ gbɔ wu ɖeka', other: 'Nuŋlɔɖiwo sɔ gbɔ wu {0}' },
  upload: 'Ɖoɖo ɖa medze edzi o',
  remove: 'Ɖeɖe ɖa medze edzi o',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Asidedenu, naneke mele eme o',
  signed: 'Asidedenu, wode asi te',
  typeMode: 'Ŋlɔ wò ŋkɔ',
  typeLabel: 'Ŋkɔ',
  clear: 'Klɔ ɖa',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Amadede',
  dialog: 'Amadede tiala',
  area: 'Amadede ƒe sesẽ kple keklẽ',
  colors: 'Amadedewo',
  recentColors: 'Amadede siwo nèzã fifia',
  noColor: 'Amadede aɖeke meli o',
  apply: 'Zãe',
  cancel: 'Ɖe asi le eŋu',
  current: 'Fifitɔ',
  previous: 'Esi do ŋgɔ',
  clear: 'Klɔ ɖa',
  hex: 'Hex',
  switchToSwatches: 'Fia amadede ƒe kpɔɖeŋuwo',
  switchToArea: 'Fia amadede ƒe teƒe',
  saturation: 'Amadede ƒe sesẽ',
  brightness: 'Keklẽ',
  hue: 'Amadede ƒomevi',
  alpha: 'Kpɔ to eme ƒe dzidzenu',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Amadede',
  saturation: 'Amadede ƒe sesẽ',
  brightness: 'Keklẽ',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Amadede ƒomevi',
  alpha: 'Kpɔ to eme ƒe dzidzenu',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Klɔ ɖa',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Amadede aɖeke meli o',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Amadedewo',
  noColor: 'Amadede aɖeke meli o',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Nuƒoƒo wòazu nuŋɔŋlɔ',
  start: 'Dze toɖoɖo gɔme',
  stop: 'Tɔ te le toɖoɖo ŋu',
  unsupported: 'Brausa sia mete ŋu sea nuƒoƒo gɔme o',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Ɖoe ɖa',
});
