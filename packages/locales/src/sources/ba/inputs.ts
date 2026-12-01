// Bashkir text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'ҡыҙыл'],
  [45, 'ҡыҙғылт һары'],
  [70, 'һары'],
  [100, 'һарғылт йәшел'],
  [155, 'йәшел'],
  [190, 'зәңгәр'],
  [250, 'күк'],
  [285, 'шәмәхә'],
  [330, 'ал-шәмәхә'],
  [345, 'алһыу'],
  [361, 'ҡыҙыл'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'ҡыҙыл';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'үтә күренмәле';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'бик ҡараңғы ' : l < 38 ? 'ҡараңғы ' : l > 85 ? 'бик асыҡ ' : l > 65 ? 'асыҡ ' : '';
  let name: string;
  if (l < 6) name = 'ҡара';
  else if (l > 97) name = 'аҡ';
  else if (s < 10) name = `${lightness}һоро`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'ҡыҙғылт һары' || hue === 'ҡыҙыл') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'һорғылт ' : s > 85 ? 'ҡуйы ' : ''}${brown ? 'көрән' : hue}`;
  }
  return color.alpha < 1 ? `${name}, үтә күренмәүсәнлек ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Таҙартыу',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Таҙартыу',
  incomplete: 'Ҡиммәтте тулыһынса индерегеҙ.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Арттырыу',
  decrement: 'Кәметеү',
  clear: 'Таҙартыу',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Бөтә символдарҙы индерегеҙ: {0}',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Йондоҙҙар: {0} / {1}',
  clear: 'Баһаны таҙартыу',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Минимум',
  end: 'Максимум',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Файлдарҙы һайлағыҙ йәки бында һөйрәп килтерегеҙ',
  uploadAll: 'Йөкләү',
  clearAll: 'Таҙартыу',
  removeFile: 'Алып ташлау: {0}',
  cancelFile: 'Туҡтатыу: {0}',
  retryFile: 'Ҡабатлап ҡарау: {0}',
  filesAdded: 'Өҫтәлгән файлдар: {0}',
  queued: 'Әҙер',
  uploading: 'Йөкләнә',
  uploaded: 'Йөкләнде',
  error: 'Йөкләп булманы',
  canceled: 'Туҡтатылды',
  type: 'Был файл төрөнә рөхсәт юҡ',
  tooSmall: 'Минималь ҙурлыҡтан бәләкәй: {0}',
  tooLarge: 'Максималь ҙурлыҡтан ҙур: {0}',
  tooMany: 'Файлдар артыҡ күп (иң күбе {0})',
  upload: 'Йөкләп булманы',
  remove: 'Алып ташлап булманы',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Ҡултамға, буш',
  signed: 'Ҡултамға, ҡуйылған',
  typeMode: 'Исемегеҙҙе яҙығыҙ',
  typeLabel: 'Исем',
  clear: 'Таҙартыу',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Төҫ',
  dialog: 'Төҫ һайлау',
  area: 'Ҡуйылыҡ һәм яҡтылыҡ',
  colors: 'Төҫтәр',
  recentColors: 'Һуңғы төҫтәр',
  noColor: 'Төҫһөҙ',
  apply: 'Ҡулланыу',
  cancel: 'Баш тартыу',
  current: 'Хәҙерге',
  previous: 'Алдағы',
  clear: 'Таҙартыу',
  hex: 'HEX',
  switchToSwatches: 'Төҫ үрнәктәрен күрһәтеү',
  switchToArea: 'Төҫ майҙанын күрһәтеү',
  saturation: 'Ҡуйылыҡ',
  brightness: 'Яҡтылыҡ',
  hue: 'Төҫ тоны',
  alpha: 'Альфа',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Төҫ',
  saturation: 'Ҡуйылыҡ',
  brightness: 'Яҡтылыҡ',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Төҫ тоны',
  alpha: 'Альфа',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Таҙартыу',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Төҫһөҙ',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Төҫтәр',
  noColor: 'Төҫһөҙ',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Һөйләмде текстҡа әйләндереү',
  start: 'Тыңлай башлау',
  stop: 'Тыңлауҙы туҡтатыу',
  unsupported: 'Был браузер һөйләмде таныуҙы хупламай',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Ебәреү',
});
