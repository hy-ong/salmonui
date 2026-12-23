// Finnish text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'punainen'],
  [45, 'oranssi'],
  [70, 'keltainen'],
  [100, 'kellanvihreä'],
  [155, 'vihreä'],
  [190, 'syaani'],
  [250, 'sininen'],
  [285, 'violetti'],
  [330, 'magenta'],
  [345, 'pinkki'],
  [361, 'punainen'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'punainen';

/** Separate words, because the compound "vaaleanpunainen" (light red) means pink. */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'läpinäkyvä';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'hyvin tumma ' : l < 38 ? 'tumma ' : l > 85 ? 'hyvin vaalea ' : l > 65 ? 'vaalea ' : '';
  let name: string;
  if (l < 6) name = 'musta';
  else if (l > 97) name = 'valkoinen';
  else if (s < 10) name = `${lightness}harmaa`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'oranssi' || hue === 'punainen') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'harmahtava ' : s > 85 ? 'kirkas ' : ''}${brown ? 'ruskea' : hue}`;
  }
  return color.alpha < 1 ? `${name}, peittävyys ${Math.round(color.alpha * 100)} %` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Tyhjennä',
  showPassword: 'Näytä salasana',
  search: 'Hae',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Tyhjennä',
  incomplete: 'Täydennä arvo.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Suurenna',
  decrement: 'Pienennä',
  clear: 'Tyhjennä',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Kirjoita kaikki merkit ({0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Tähtiä: {0} / {1}',
  clear: 'Tyhjennä arvio',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Vähimmäisarvo',
  end: 'Enimmäisarvo',
  thumb: 'Arvo {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Selaa tiedostoja tai pudota ne tähän',
  uploadAll: 'Lähetä',
  clearAll: 'Tyhjennä',
  removeFile: 'Poista: {0}',
  cancelFile: 'Peruuta: {0}',
  retryFile: 'Yritä uudelleen: {0}',
  filesAdded: { one: '{0} tiedosto lisätty', other: '{0} tiedostoa lisätty' },
  preparing: 'Käsitellään',
  queued: 'Valmiina lähetettäväksi',
  uploading: 'Lähetetään',
  uploaded: 'Lähetetty',
  error: 'Lähetys epäonnistui',
  canceled: 'Peruutettu',
  type: 'Tiedostotyyppi ei ole sallittu',
  tooSmall: 'Liian pieni (vähintään {0})',
  tooLarge: 'Liian suuri (enintään {0})',
  tooMany: 'Liikaa tiedostoja (enintään {0})',
  upload: 'Lähetys epäonnistui',
  remove: 'Poistaminen epäonnistui',
  previewFile: 'Esikatsele: {0}',
  downloadFile: 'Lataa: {0}',
  rejected: 'Tiedosto hylättiin',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Allekirjoitus, tyhjä',
  signed: 'Allekirjoitus, allekirjoitettu',
  typeMode: 'Kirjoita nimesi',
  typeLabel: 'Nimi',
  clear: 'Tyhjennä',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Väri',
  dialog: 'Värinvalitsin',
  area: 'Värikylläisyys ja kirkkaus',
  colors: 'Värit',
  recentColors: 'Viimeksi käytetyt värit',
  noColor: 'Ei väriä',
  apply: 'Käytä',
  cancel: 'Peruuta',
  current: 'Nykyinen',
  previous: 'Edellinen',
  clear: 'Tyhjennä',
  hex: 'Heksa',
  switchToSwatches: 'Näytä värimallit',
  switchToArea: 'Näytä värialue',
  saturation: 'Värikylläisyys',
  brightness: 'Kirkkaus',
  hue: 'Sävy',
  alpha: 'Alfa',
  format: 'Värimuoto',
  solid: 'Yksivärinen',
  gradient: 'Liukuväri',
  stop: 'Väripysäytin {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Väri',
  saturation: 'Värikylläisyys',
  brightness: 'Kirkkaus',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Sävy',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Tyhjennä',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Ei väriä',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Värit',
  noColor: 'Ei väriä',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Puheen muuntaminen tekstiksi',
  start: 'Aloita kuuntelu',
  stop: 'Lopeta kuuntelu',
  unsupported: 'Tämä selain ei tue puheentunnistusta',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Lähetä',
});
