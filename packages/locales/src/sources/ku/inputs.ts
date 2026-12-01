// Northern Kurdish (Kurmanji) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read. */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'sor'],
  [45, 'porteqalî'],
  [70, 'zer'],
  [100, 'kesk-zer'],
  [155, 'kesk'],
  [190, 'fîrozeyî'],
  [250, 'şîn'],
  [285, 'mor'],
  [330, 'erxewanî'],
  [345, 'pembe'],
  [361, 'sor'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'sor';

// The color first, then its saturation and lightness after commas: no ezafe to agree with.
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'zelal';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ', pir tarî' : l < 38 ? ', tarî' : l > 85 ? ', pir vekirî' : l > 65 ? ', vekirî' : '';
  let name: string;
  if (l < 6) name = 'reş';
  else if (l > 97) name = 'spî';
  else if (s < 10) name = `gewr${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'porteqalî' || hue === 'sor') && l < 38 && s < 85;
    name = `${brown ? 'qehweyî' : hue}${s < 35 ? ', gewrbûyî' : s > 85 ? ', geş' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, nezelalî ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Paqij bike',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Paqij bike',
  incomplete: 'Ji kerema xwe nirxê temam bike.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Zêde bike',
  decrement: 'Kêm bike',
  clear: 'Paqij bike',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Hemû {0} tîp binivîse', other: 'Hemû {0} tîp binivîse' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0} ji {1} stêrkan', other: '{0} ji {1} stêrkan' },
  clear: 'Nirxandinê paqij bike',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Kêmtirîn',
  end: 'Zêdetirîn',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Pelan bigere an bikişîne vir',
  uploadAll: 'Bar bike',
  clearAll: 'Paqij bike',
  removeFile: 'Rake: {0}',
  cancelFile: 'Betal bike: {0}',
  retryFile: 'Dîsa biceribîne: {0}',
  filesAdded: { one: '{0} pel hat zêdekirin', other: '{0} pel hatin zêdekirin' },
  queued: 'Amade',
  uploading: 'Tê barkirin',
  uploaded: 'Hat barkirin',
  error: 'Barkirin bi ser neket',
  canceled: 'Hat betalkirin',
  type: 'Cureyê pelê nayê qebûlkirin',
  tooSmall: 'Ji {0} biçûktir e',
  tooLarge: 'Ji {0} mezintir e',
  tooMany: { one: 'Ji {0} pelî zêdetir', other: 'Ji {0} pelan zêdetir' },
  upload: 'Barkirin bi ser neket',
  remove: 'Rakirin bi ser neket',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Îmze, vala',
  signed: 'Îmze, hatiye îmzekirin',
  typeMode: 'Navê xwe binivîse',
  typeLabel: 'Nav',
  clear: 'Paqij bike',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Reng',
  dialog: 'Hilbijêrê rengan',
  area: 'Têrbûn û ronahî',
  colors: 'Reng',
  recentColors: 'Rengên dawî',
  noColor: 'Bê reng',
  apply: 'Bisepîne',
  cancel: 'Betal bike',
  current: 'Niha',
  previous: 'Berê',
  clear: 'Paqij bike',
  hex: 'Hex',
  switchToSwatches: 'Nimûneyên rengan nîşan bide',
  switchToArea: 'Qada rengan nîşan bide',
  saturation: 'Têrbûn',
  brightness: 'Ronahî',
  hue: 'Ton',
  alpha: 'Alfa',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Reng',
  saturation: 'Têrbûn',
  brightness: 'Ronahî',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Ton',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Paqij bike',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Bê reng',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Reng',
  noColor: 'Bê reng',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Ji axaftinê bo nivîsê',
  start: 'Guhdarîkirinê dest pê bike',
  stop: 'Guhdarîkirinê rawestîne',
  unsupported: 'Naskirina axaftinê di vê gerokê de nayê piştgirîkirin',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Bişîne',
});
