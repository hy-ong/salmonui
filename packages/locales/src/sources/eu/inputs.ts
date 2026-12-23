// Basque text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

/** A color alone ("gorria") and before an adjective ("gorri iluna"): only the last word takes the article. */
type Name = readonly [alone: string, stem: string];

const RED: Name = ['gorria', 'gorri'];
const ORANGE: Name = ['laranja', 'laranja'];

const HUES: readonly (readonly [number, Name])[] = [
  [15, RED],
  [45, ORANGE],
  [70, ['horia', 'hori']],
  [100, ['berde horixka', 'berde horixka']],
  [155, ['berdea', 'berde']],
  [190, ['ziana', 'zian']],
  [250, ['urdina', 'urdin']],
  [285, ['morea', 'more']],
  [330, ['magenta', 'magenta']],
  [345, ['arrosa', 'arrosa']],
  [361, RED],
];

const nameOf = (hue: number): Name => HUES.find(([end]) => hue < end)?.[1] ?? RED;

const hueName = (hue: number): string => nameOf(hue)[0];

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'gardena';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'oso iluna' : l < 38 ? 'iluna' : l > 85 ? 'oso argia' : l > 65 ? 'argia' : '';
  let name: string;
  if (l < 6) name = 'beltza';
  else if (l > 97) name = 'zuria';
  else if (s < 10) name = lightness ? `gris ${lightness}` : 'grisa';
  else {
    const hue = nameOf(color.hue);
    const brown = (hue === ORANGE || hue === RED) && l < 38 && s < 85;
    const [alone, stem]: Name = brown ? ['marroia', 'marroi'] : hue;
    if (s < 35) name = lightness ? `${stem} grisaxka ${lightness}` : `${stem} grisaxka`;
    else if (s > 85) name = lightness ? `${stem} bizi ${lightness}` : `${stem} bizia`;
    else name = lightness ? `${stem} ${lightness}` : alone;
  }
  return color.alpha < 1 ? `${name}, opakutasuna: % ${Math.round(color.alpha * 100)}` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Garbitu',
  showPassword: 'Erakutsi pasahitza',
  search: 'Bilatu',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Garbitu',
  incomplete: 'Osatu balioa.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Handitu',
  decrement: 'Txikitu',
  clear: 'Garbitu',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Idatzi karaktere guztiak ({0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Izarrak: {0} / {1}',
  clear: 'Garbitu balorazioa',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimoa',
  end: 'Maximoa',
  thumb: '{0}. balioa',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Arakatu fitxategiak edo jaregin hemen',
  uploadAll: 'Igo',
  clearAll: 'Garbitu',
  removeFile: 'Kendu: {0}',
  cancelFile: 'Utzi bertan behera: {0}',
  retryFile: 'Saiatu berriro: {0}',
  filesAdded: { one: 'Fitxategi bat gehitu da', other: '{0} fitxategi gehitu dira' },
  preparing: 'Prozesatzen',
  queued: 'Prest',
  uploading: 'Igotzen',
  uploaded: 'Igota',
  error: 'Ezin izan da igo',
  canceled: 'Bertan behera utzita',
  type: 'Fitxategi mota hau ez da onartzen',
  tooSmall: 'Txikiegia (gutxienez {0})',
  tooLarge: 'Handiegia (gehienez {0})',
  tooMany: 'Fitxategi gehiegi (gehienez {0})',
  upload: 'Ezin izan da igo',
  remove: 'Ezin izan da kendu',
  previewFile: 'Aurreikusi: {0}',
  downloadFile: 'Deskargatu: {0}',
  rejected: 'Fitxategia baztertu da',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Sinadura, hutsik',
  signed: 'Sinadura, sinatuta',
  typeMode: 'Idatzi zure izena',
  typeLabel: 'Izena',
  clear: 'Garbitu',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Kolorea',
  dialog: 'Kolore-hautatzailea',
  area: 'Saturazioa eta distira',
  colors: 'Koloreak',
  recentColors: 'Azken koloreak',
  noColor: 'Kolorerik ez',
  apply: 'Aplikatu',
  cancel: 'Utzi',
  current: 'Unekoa',
  previous: 'Aurrekoa',
  clear: 'Garbitu',
  hex: 'Hex',
  switchToSwatches: 'Erakutsi kolore-laginak',
  switchToArea: 'Erakutsi kolore-eremua',
  saturation: 'Saturazioa',
  brightness: 'Distira',
  hue: 'Ñabardura',
  alpha: 'Alfa',
  format: 'Kolore-formatua',
  solid: 'Solidoa',
  gradient: 'Gradientea',
  stop: '{0}. kolore-puntua',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Kolorea',
  saturation: 'Saturazioa',
  brightness: 'Distira',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Ñabardura',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Garbitu',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Kolorerik ez',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Koloreak',
  noColor: 'Kolorerik ez',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Ahotsa testu bihurtzea',
  start: 'Hasi entzuten',
  stop: 'Utzi entzuteari',
  unsupported: 'Nabigatzaile honek ez du ahots-ezagutza onartzen',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Bidali',
});
