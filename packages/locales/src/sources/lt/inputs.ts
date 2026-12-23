// Lithuanian text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

/** Feminine, to agree with "spalva" (color). */
const HUES: readonly (readonly [number, string])[] = [
  [15, 'raudona'],
  [45, 'oranžinė'],
  [70, 'geltona'],
  [100, 'gelsvai žalia'],
  [155, 'žalia'],
  [190, 'žydra'],
  [250, 'mėlyna'],
  [285, 'violetinė'],
  [330, 'purpurinė'],
  [345, 'rožinė'],
  [361, 'raudona'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'raudona';

/** The modifiers are adverbs: "tamsiai pilkšvai žalia". */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'permatoma';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'labai tamsiai ' : l < 38 ? 'tamsiai ' : l > 85 ? 'labai šviesiai ' : l > 65 ? 'šviesiai ' : '';
  let name: string;
  if (l < 6) name = 'juoda';
  else if (l > 97) name = 'balta';
  else if (s < 10) name = `${lightness}pilka`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'oranžinė' || hue === 'raudona') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'pilkšvai ' : s > 85 ? 'ryškiai ' : ''}${brown ? 'ruda' : hue}`;
  }
  return color.alpha < 1 ? `${name}, nepermatomumas ${Math.round(color.alpha * 100)} %` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Išvalyti',
  showPassword: 'Rodyti slaptažodį',
  search: 'Ieškoti',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Išvalyti',
  incomplete: 'Įveskite visą reikšmę.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Didinti',
  decrement: 'Mažinti',
  clear: 'Išvalyti',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Įveskite {0} simbolį', few: 'Įveskite visus {0} simbolius', other: 'Įveskite visus {0} simbolių' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Žvaigždučių: {0} iš {1}',
  clear: 'Išvalyti įvertinimą',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Mažiausia reikšmė',
  end: 'Didžiausia reikšmė',
  thumb: 'Reikšmė {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Pasirinkite arba nuvilkite failus čia',
  uploadAll: 'Įkelti',
  clearAll: 'Išvalyti',
  removeFile: 'Pašalinti: {0}',
  cancelFile: 'Atšaukti: {0}',
  retryFile: 'Bandyti dar kartą: {0}',
  filesAdded: { one: 'Pridėtas {0} failas', few: 'Pridėti {0} failai', other: 'Pridėta {0} failų' },
  preparing: 'Apdorojama',
  queued: 'Parengta',
  uploading: 'Įkeliama',
  uploaded: 'Įkelta',
  error: 'Nepavyko įkelti',
  canceled: 'Atšaukta',
  type: 'Neleidžiamas failo tipas',
  tooSmall: 'Mažesnis nei {0}',
  tooLarge: 'Didesnis nei {0}',
  tooMany: { one: 'Daugiau nei {0} failas', few: 'Daugiau nei {0} failai', other: 'Daugiau nei {0} failų' },
  upload: 'Nepavyko įkelti',
  remove: 'Nepavyko pašalinti',
  previewFile: 'Peržiūrėti: {0}',
  downloadFile: 'Atsisiųsti: {0}',
  rejected: 'Failas atmestas',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Parašas, tuščia',
  signed: 'Parašas, pasirašyta',
  typeMode: 'Įveskite savo vardą ir pavardę',
  typeLabel: 'Vardas ir pavardė',
  clear: 'Išvalyti',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Spalva',
  dialog: 'Spalvų parinkiklis',
  area: 'Sodrumas ir ryškumas',
  colors: 'Spalvos',
  recentColors: 'Paskutinės spalvos',
  noColor: 'Be spalvos',
  apply: 'Taikyti',
  cancel: 'Atšaukti',
  current: 'Dabartinė',
  previous: 'Ankstesnė',
  clear: 'Išvalyti',
  hex: 'Šešioliktainis kodas',
  switchToSwatches: 'Rodyti spalvų pavyzdžius',
  switchToArea: 'Rodyti spalvų sritį',
  saturation: 'Sodrumas',
  brightness: 'Ryškumas',
  hue: 'Atspalvis',
  alpha: 'Nepermatomumas',
  format: 'Spalvos formatas',
  solid: 'Vientisa',
  gradient: 'Gradientas',
  stop: 'Spalvos taškas {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Spalva',
  saturation: 'Sodrumas',
  brightness: 'Ryškumas',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Atspalvis',
  alpha: 'Nepermatomumas',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Išvalyti',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Be spalvos',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Spalvos',
  noColor: 'Be spalvos',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Kalbos vertimas tekstu',
  start: 'Pradėti klausytis',
  stop: 'Baigti klausytis',
  unsupported: 'Ši naršyklė nepalaiko kalbos atpažinimo',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Pateikti',
});
