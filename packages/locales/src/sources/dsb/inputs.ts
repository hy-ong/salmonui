// Lower Sorbian text of the @salmonui/inputs families.

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read. */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Masculine adjectives, the citation form that color lists use.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'cerwjeny'],
  [45, 'oranžowy'],
  [70, 'žołty'],
  [100, 'žołtozeleny'],
  [155, 'zeleny'],
  [190, 'cyanowy'],
  [250, 'módry'],
  [285, 'purpurny'],
  [330, 'magentowy'],
  [345, 'rožowy'],
  [361, 'cerwjeny'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'cerwjeny';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'transparentny';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'wjelgin śamny ' : l < 38 ? 'śamny ' : l > 85 ? 'wjelgin swětły ' : l > 65 ? 'swětły ' : '';
  let name: string;
  if (l < 6) name = 'carny';
  else if (l > 97) name = 'běły';
  else if (s < 10) name = `${lightness}šery`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'oranžowy' || hue === 'cerwjeny') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'šerojty ' : s > 85 ? 'žywy ' : ''}${brown ? 'bruny' : hue}`;
  }
  return color.alpha < 1 ? `${name}, opacita ${Math.round(color.alpha * 100)}\u00a0%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Wuprozniś',
  showPassword: 'Gronidło pokazaś',
  search: 'Pytaś',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Wuprozniś',
  incomplete: 'Zapódajśo dopołnu gódnotu.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Pówušyś',
  decrement: 'Pónižyś',
  clear: 'Wuprozniś',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Zapódajśo wšykne znamuška ({0})', two: 'Zapódajśo wšykne znamuška ({0})', few: 'Zapódajśo wšykne znamuška ({0})', other: 'Zapódajśo wšykne znamuška ({0})' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: 'Gwězdki: {0} z {1}', two: 'Gwězdki: {0} z {1}', few: 'Gwězdki: {0} z {1}', other: 'Gwězdki: {0} z {1}' },
  clear: 'Pógódnośenje wuprozniś',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimum',
  end: 'Maksimum',
  thumb: 'Gódnota {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Dataje pśepytaś abo sem śěgnuś',
  uploadAll: 'Nagraś',
  clearAll: 'Wuprozniś',
  removeFile: 'Wótwónoźeś: {0}',
  cancelFile: 'Pśetergnuś: {0}',
  retryFile: 'Hyšći raz wopytaś: {0}',
  filesAdded: { one: 'Pśidane dataje: {0}', two: 'Pśidane dataje: {0}', few: 'Pśidane dataje: {0}', other: 'Pśidane dataje: {0}' },
  preparing: 'Pśeźěłujo se',
  queued: 'Gótowe za nagraśe',
  uploading: 'Nagrawa se',
  uploaded: 'Nagrate',
  error: 'Nagraśe njejo se raźiło',
  canceled: 'Pśetergnjone',
  type: 'Datajowy typ njejo dowólony',
  tooSmall: 'Mjeńše ako {0}',
  tooLarge: 'Wětše ako {0}',
  tooMany: { one: 'Maksimalna licba datajow jo pśekšocona ({0})', two: 'Maksimalna licba datajow jo pśekšocona ({0})', few: 'Maksimalna licba datajow jo pśekšocona ({0})', other: 'Maksimalna licba datajow jo pśekšocona ({0})' },
  upload: 'Nagraśe njejo se raźiło',
  remove: 'Wótwónoźenje njejo se raźiło',
  previewFile: 'Pśeglěd: {0}',
  downloadFile: 'Ześěgnuś: {0}',
  rejected: 'Dataja jo se wótpokazała',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Pódpis, prozny',
  signed: 'Pódpis, pódpisany',
  typeMode: 'Zapódajśo swójo mě',
  typeLabel: 'Mě',
  clear: 'Wuprozniś',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Barwa',
  dialog: 'Wuběrk barwy',
  area: 'Naseśenje a swětłosć',
  colors: 'Barwy',
  recentColors: 'Ako slědne wužyte barwy',
  noColor: 'Žedna barwa',
  apply: 'Nałožyś',
  cancel: 'Pśetergnuś',
  current: 'Aktualna',
  previous: 'Pjerwjejšna',
  clear: 'Wuprozniś',
  hex: 'Hex',
  switchToSwatches: 'Barwowe mustry pokazaś',
  switchToArea: 'Barwowe pólo pokazaś',
  saturation: 'Naseśenje',
  brightness: 'Swětłosć',
  hue: 'Barwowy ton',
  alpha: 'Alfa',
  format: 'Format barwy',
  solid: 'Jadnobarwny',
  gradient: 'Pśeběg',
  stop: 'Barwowy dypk {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Barwa',
  saturation: 'Naseśenje',
  brightness: 'Swětłosć',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Barwowy ton',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Wuprozniś',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Žedna barwa',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Barwy',
  noColor: 'Žedna barwa',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Powědanje do teksta',
  start: 'Słuchanje zachopiś',
  stop: 'Słuchanje skóńcyś',
  unsupported: 'Spóznaśe powědanja se w toś tom wobglědowaku njepódpěra',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Wótpósłaś',
});
