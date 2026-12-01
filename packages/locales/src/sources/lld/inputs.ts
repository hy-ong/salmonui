// Ladin (Val Badia, the variety of the CLDR lld data) text of the
// @salmonui/inputs families. Colour names are given in the masculine
// ("le blö"); the adjectives follow them ("blö scür").
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'cöcen'],
  [45, 'oransc'],
  [70, 'jal'],
  [100, 'vërt jal'],
  [155, 'vërt'],
  [190, 'cian'],
  [250, 'blö'],
  [285, 'viola'],
  [330, 'magenta'],
  [345, 'rosa'],
  [361, 'cöcen'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'cöcen';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'transparënt';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' dër scür' : l < 38 ? ' scür' : l > 85 ? ' dër tler' : l > 65 ? ' tler' : '';
  let name: string;
  if (l < 6) name = 'nëgher';
  else if (l > 97) name = 'blanch';
  else if (s < 10) name = `grisc${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'oransc' || hue === 'cöcen') && l < 38 && s < 85;
    name = `${brown ? 'brun' : hue}${s < 35 ? ' smort' : s > 85 ? ' vif' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% opach` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Svödé',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Svödé',
  incomplete: 'Completé la valur.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Aumenté',
  decrement: 'Smendrí',
  clear: 'Svödé',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Scrí ite {0} carater', many: 'Scrí ite düc i {0} caraters', other: 'Scrí ite düc i {0} caraters' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0} de {1} stëra', many: '{0} de {1} stëres', other: '{0} de {1} stëres' },
  clear: 'Scancelé la valutaziun',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minim',
  end: 'Massim',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Chirí o tré ca file',
  uploadAll: 'Ciarié sö',
  clearAll: 'Svödé',
  removeFile: 'Tó demez: {0}',
  cancelFile: 'Anulé: {0}',
  retryFile: 'Proé danü: {0}',
  filesAdded: { one: 'File injunté: {0}', many: 'File injunté: {0}', other: 'File injunté: {0}' },
  queued: 'Pront',
  uploading: 'Ciariamënt sö',
  uploaded: 'Ciarié sö',
  error: 'Ciariamënt sö nia reussi',
  canceled: 'Anulé',
  type: 'Tip de file nia permetü',
  tooSmall: 'Plü pice co {0}',
  tooLarge: 'Plü gran co {0}',
  tooMany: { one: 'Plü de {0} file', many: 'Plü de {0} file', other: 'Plü de {0} file' },
  upload: 'Ciariamënt sö nia reussi',
  remove: 'Impossibl de tó demez',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Firma, vöta',
  signed: 'Firma, firmada',
  typeMode: 'Scrí ite l’inom',
  typeLabel: 'Inom',
  clear: 'Svödé',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Colur',
  dialog: 'Selezioné la colur',
  area: 'Saturaziun y lominosité',
  colors: 'Colurs',
  recentColors: 'Ultimes colurs',
  noColor: 'Deguna colur',
  apply: 'Apliché',
  cancel: 'Anulé',
  current: 'Atuala',
  previous: 'Da denant',
  clear: 'Svödé',
  hex: 'Hex',
  switchToSwatches: 'Mostré i campiuns',
  switchToArea: 'Mostré l’area dles colurs',
  saturation: 'Saturaziun',
  brightness: 'Lominosité',
  hue: 'Tinta',
  alpha: 'Alfa',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Colur',
  saturation: 'Saturaziun',
  brightness: 'Lominosité',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Tinta',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Svödé',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Deguna colur',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Colurs',
  noColor: 'Deguna colur',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Reconoscimënt vocal',
  start: 'Taché ia a scuté',
  stop: 'Fermé de scuté',
  unsupported: 'Le reconoscimënt vocal n’é nia sostignü te chësc browser',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Mandé',
});
