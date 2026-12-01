// Kinyarwanda text of the @salmonui/inputs families. Kinyarwanda has only the
// plural form "other". The color names put the adjectives after the noun and
// make them agree with its noun class (umutuku wijimye, ubururu bwijimye).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description, in degrees: the end, the name and
// the concord of its noun class before a vowel and before a consonant.
const HUES: readonly (readonly [number, string, string, string])[] = [
  [15, 'umutuku', 'w', 'u'],
  [45, 'icunga', 'ry', 'ri'],
  [70, 'umuhondo', 'w', 'u'],
  [100, 'icyatsi kijya umuhondo', 'cy', 'ki'],
  [155, 'icyatsi', 'cy', 'ki'],
  [190, 'ubururu bujya icyatsi', 'bw', 'bu'],
  [250, 'ubururu', 'bw', 'bu'],
  [285, 'move', 'y', 'i'],
  [330, 'majenta', 'y', 'i'],
  [345, 'iroza', 'y', 'i'],
  [361, 'umutuku', 'w', 'u'],
];

const GRAY: readonly [number, string, string, string] = [0, 'ikijuju', 'cy', 'ki'];

const BROWN: readonly [number, string, string, string] = [0, 'ikigina', 'cy', 'ki'];

const hueOf = (hue: number): readonly [number, string, string, string] => HUES.find(([end]) => hue < end) ?? HUES[0];

const hueName = (hue: number): string => hueOf(hue)[1];

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'birabonerana';
  const { s, l } = color.toHsl();
  let name: string;
  if (l < 6) name = 'umukara';
  else if (l > 97) name = 'umweru';
  else {
    let entry = s < 10 ? GRAY : hueOf(color.hue);
    // Dark, muted reds and oranges read as brown.
    if ((entry[1] === 'umutuku' || entry[1] === 'icunga') && l < 38 && s < 85) entry = BROWN;
    const [, noun, vowel, consonant] = entry;
    const saturation = s < 10 ? '' : s < 35 ? `${consonant}vanze n'ikijuju` : s > 85 ? `${consonant}rabagirana` : '';
    const lightness = l < 22 ? `${vowel}ijimye cyane` : l < 38 ? `${vowel}ijimye` : l > 85 ? `${vowel}erurutse cyane` : l > 65 ? `${vowel}erurutse` : '';
    name = [noun, saturation, lightness].filter(Boolean).join(' ');
  }
  return color.alpha < 1 ? `${name}, ubugaragare ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Siba',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Siba',
  incomplete: 'Uzuza agaciro kose.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Ongera',
  decrement: 'Gabanya',
  clear: 'Siba',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { other: 'Andika inyuguti zose uko ari {0}' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { other: 'Inyenyeri {0} kuri {1}' },
  clear: 'Siba amanota',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Agaciro gato',
  end: 'Agaciro kanini',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Shakisha dosiye cyangwa uzishyire hano',
  uploadAll: 'Shyiraho',
  clearAll: 'Siba',
  removeFile: 'Kuraho {0}',
  cancelFile: 'Hagarika {0}',
  retryFile: 'Ongera ugerageze {0}',
  filesAdded: { other: 'Dosiye zongeweho: {0}' },
  queued: 'Byiteguye',
  uploading: 'Birimo gushyirwaho',
  uploaded: 'Byashyizweho',
  error: 'Gushyiraho byanze',
  canceled: 'Byahagaritswe',
  type: 'Ubu bwoko bwa dosiye ntibwemewe',
  tooSmall: 'Iri munsi ya {0}',
  tooLarge: 'Irenze {0}',
  tooMany: { other: 'Dosiye zirenze {0}' },
  upload: 'Gushyiraho byanze',
  remove: 'Gukuraho byanze',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Umukono, nta kirimo',
  signed: 'Umukono, washyizweho',
  typeMode: 'Andika izina ryawe',
  typeLabel: 'Izina',
  clear: 'Siba',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Ibara',
  dialog: 'Gutoranya ibara',
  area: "Ubukana n'urumuri",
  colors: 'Amabara',
  recentColors: 'Amabara aheruka',
  noColor: 'Nta bara',
  apply: 'Emeza',
  cancel: 'Hagarika',
  current: 'Iriho',
  previous: 'Iryabanje',
  clear: 'Siba',
  hex: 'Hex',
  switchToSwatches: 'Erekana amabara yateganyijwe',
  switchToArea: "Erekana ahantu h'amabara",
  saturation: "Ubukana bw'ibara",
  brightness: 'Urumuri',
  hue: 'Ibara nyamukuru',
  alpha: 'Ubugaragare',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Ibara',
  saturation: "Ubukana bw'ibara",
  brightness: 'Urumuri',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Ibara nyamukuru',
  alpha: 'Ubugaragare',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Siba',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Nta bara',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Amabara',
  noColor: 'Nta bara',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Ijwi rihinduka inyandiko',
  start: 'Tangira kumva',
  stop: 'Hagarika kumva',
  unsupported: 'Kumenya ijwi ntibishoboka muri iyi mushakisha',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Ohereza',
});
