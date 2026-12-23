// Estonian text of the @salmonui/inputs families.

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read. */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'punane'],
  [45, 'oranž'],
  [70, 'kollane'],
  [100, 'kollakasroheline'],
  [155, 'roheline'],
  [190, 'tsüaan'],
  [250, 'sinine'],
  [285, 'lilla'],
  [330, 'magenta'],
  [345, 'roosa'],
  [361, 'punane'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'punane';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'läbipaistev';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'väga tume ' : l < 38 ? 'tume ' : l > 85 ? 'väga hele ' : l > 65 ? 'hele ' : '';
  let name: string;
  if (l < 6) name = 'must';
  else if (l > 97) name = 'valge';
  else if (s < 10) name = `${lightness}hall`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'oranž' || hue === 'punane') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'hallikas ' : s > 85 ? 'erk ' : ''}${brown ? 'pruun' : hue}`;
  }
  return color.alpha < 1 ? `${name}, katvus ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Tühjenda',
  showPassword: 'Näita parooli',
  search: 'Otsi',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Tühjenda',
  incomplete: 'Sisestage väärtus lõpuni.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Suurenda väärtust',
  decrement: 'Vähenda väärtust',
  clear: 'Tühjenda',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Sisestage kõik märgid ({0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Tärne: {0}/{1}',
  clear: 'Tühjenda hinnang',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Miinimum',
  end: 'Maksimum',
  thumb: 'Väärtus {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Valige failid või lohistage need siia',
  uploadAll: 'Laadi üles',
  clearAll: 'Tühjenda',
  removeFile: 'Eemalda: {0}',
  cancelFile: 'Katkesta: {0}',
  retryFile: 'Proovi uuesti: {0}',
  filesAdded: { one: 'Lisatud {0} fail', other: 'Lisatud {0} faili' },
  preparing: 'Töötlemisel',
  queued: 'Ootel',
  uploading: 'Üleslaadimine',
  uploaded: 'Üles laaditud',
  error: 'Üleslaadimine nurjus',
  canceled: 'Katkestatud',
  type: 'See failitüüp pole lubatud',
  tooSmall: 'Väiksem kui {0}',
  tooLarge: 'Suurem kui {0}',
  tooMany: { one: 'Rohkem kui {0} fail', other: 'Rohkem kui {0} faili' },
  upload: 'Üleslaadimine nurjus',
  remove: 'Eemaldamine nurjus',
  previewFile: 'Eelvaade: {0}',
  downloadFile: 'Laadi alla: {0}',
  rejected: 'Fail lükati tagasi',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Allkiri, tühi',
  signed: 'Allkiri, allkirjastatud',
  typeMode: 'Tippige oma nimi',
  typeLabel: 'Nimi',
  clear: 'Tühjenda',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Värv',
  dialog: 'Värvivalija',
  area: 'Küllastus ja heledus',
  colors: 'Värvid',
  recentColors: 'Viimati kasutatud värvid',
  noColor: 'Värvita',
  apply: 'Rakenda',
  cancel: 'Loobu',
  current: 'Praegune',
  previous: 'Eelmine',
  clear: 'Tühjenda',
  hex: 'Hex',
  switchToSwatches: 'Kuva värvinäidised',
  switchToArea: 'Kuva värviala',
  saturation: 'Küllastus',
  brightness: 'Heledus',
  hue: 'Värvitoon',
  alpha: 'Alfa',
  format: 'Värvivorming',
  solid: 'Ühtlane',
  gradient: 'Üleminek',
  stop: 'Värvipeatus {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Värv',
  saturation: 'Küllastus',
  brightness: 'Heledus',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Värvitoon',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Tühjenda',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Värvita',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Värvid',
  noColor: 'Värvita',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Kõne tekstiks',
  start: 'Alusta kuulamist',
  stop: 'Lõpeta kuulamine',
  unsupported: 'See brauser ei toeta kõnetuvastust',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Esita',
});
