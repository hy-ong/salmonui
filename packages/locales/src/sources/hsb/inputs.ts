// Upper Sorbian text of the @salmonui/inputs families. The `validation*` keys
// of every field are the `validation` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Feminine adjectives: they agree with "barba" (color).
const HUES: readonly (readonly [number, string])[] = [
  [15, 'čerwjena'],
  [45, 'oranžowa'],
  [70, 'žołta'],
  [100, 'žołtozelena'],
  [155, 'zelena'],
  [190, 'cyanowa'],
  [250, 'módra'],
  [285, 'fioletowa'],
  [330, 'magentowa'],
  [345, 'róžowa'],
  [361, 'čerwjena'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'čerwjena';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'přewidna';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'jara ćmowa ' : l < 38 ? 'ćmowa ' : l > 85 ? 'jara swětła ' : l > 65 ? 'swětła ' : '';
  let name: string;
  if (l < 6) name = 'čorna';
  else if (l > 97) name = 'běła';
  else if (s < 10) name = `${lightness}šěra`;
  else {
    const brown = (color.hue < 45 || color.hue >= 345) && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'šěrojta ' : s > 85 ? 'intensiwna ' : ''}${brown ? 'bruna' : hueName(color.hue)}`;
  }
  return color.alpha < 1 ? `${name}, njepřewidnosć ${Math.round(color.alpha * 100)} %` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Wuprózdnić',
  showPassword: 'Hesło pokazać',
  search: 'Pytać',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Wuprózdnić',
  incomplete: 'Zapodajće dospołnu hódnotu.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Powyšić',
  decrement: 'Pomjeńšić',
  clear: 'Wuprózdnić',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Zapodajće wšě znamješka (trěbne: {0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Ličba hwěžkow: {0} z {1}',
  clear: 'Pohódnoćenje wotstronić',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimum',
  end: 'Maksimum',
  thumb: 'Hódnota {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Dataje wubrać abo sem ćahnyć',
  uploadAll: 'Nahrać',
  clearAll: 'Wuprózdnić',
  removeFile: 'Wotstronić: {0}',
  cancelFile: 'Přetorhnyć: {0}',
  retryFile: 'Hišće raz spytać: {0}',
  filesAdded: { one: '{0} dataja přidata', two: '{0} dataji přidatej', few: '{0} dataje přidate', other: '{0} datajow přidatych' },
  preparing: 'Předźěłuje so',
  queued: 'Přihotowane',
  uploading: 'Nahrawa so',
  uploaded: 'Nahrate',
  error: 'Nahraće njeje so poradźiło',
  canceled: 'Přetorhnjene',
  type: 'Datajowy typ njeje dowoleny',
  tooSmall: 'Mjeńša hač {0}',
  tooLarge: 'Wjetša hač {0}',
  tooMany: { one: 'Wjace hač {0} dataja', two: 'Wjace hač {0} dataji', few: 'Wjace hač {0} dataje', other: 'Wjace hač {0} datajow' },
  upload: 'Nahraće njeje so poradźiło',
  remove: 'Wotstronjenje njeje so poradźiło',
  previewFile: 'Přehlad: {0}',
  downloadFile: 'Sćahnyć: {0}',
  rejected: 'Dataja wotpokazana',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Podpis, prózdny',
  signed: 'Podpis, podpisane',
  typeMode: 'Zapodajće swoje mjeno',
  typeLabel: 'Mjeno',
  clear: 'Wuprózdnić',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Barba',
  dialog: 'Wuběr barby',
  area: 'Nasyćenje a swětłosć',
  colors: 'Barby',
  recentColors: 'Njedawno wužiwane barby',
  noColor: 'Žana barba',
  apply: 'Nałožić',
  cancel: 'Přetorhnyć',
  current: 'Aktualna',
  previous: 'Předchadna',
  clear: 'Wuprózdnić',
  hex: 'Hex',
  switchToSwatches: 'Barbowe mustry pokazać',
  switchToArea: 'Barbowe polo pokazać',
  saturation: 'Nasyćenje',
  brightness: 'Swětłosć',
  hue: 'Barbny ton',
  alpha: 'Alfa',
  format: 'Format barby',
  solid: 'Jednobarbny',
  gradient: 'Přeběh',
  stop: 'Barbowy dypk {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Barba',
  saturation: 'Nasyćenje',
  brightness: 'Swětłosć',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Barbny ton',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Wuprózdnić',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Žana barba',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Barby',
  noColor: 'Žana barba',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Rěč do teksta',
  start: 'Připosłuchanje započeć',
  stop: 'Připosłuchanje skónčić',
  unsupported: 'Tutón wobhladowak spóznawanje rěče njepodpěruje',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Wotpósłać',
});
