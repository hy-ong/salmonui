// Kuvi (Latin script) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read. */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'nāli'],
  [45, 'kamalā'],
  [70, 'haladiā'],
  [100, 'haladiā sabuja'],
  [155, 'sabuja'],
  [190, 'ākāsī'],
  [250, 'nila'],
  [285, 'baigani'],
  [330, 'gāḍha golāpi'],
  [345, 'golāpi'],
  [361, 'nāli'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'nāli';

// The color first, then its saturation and lightness after commas.
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'svachha';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ', bahut gāḍha' : l < 38 ? ', gāḍha' : l > 85 ? ', bahut halkā' : l > 65 ? ', halkā' : '';
  let name: string;
  if (l < 6) name = 'kalā';
  else if (l > 97) name = 'dhalā';
  else if (s < 10) name = `dhūsar${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'kamalā' || hue === 'nāli') && l < 38 && s < 85;
    name = `${brown ? 'bādāmi' : hue}${s < 35 ? ', dhūsar chhāyā' : s > 85 ? ', ujjwal' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, asvachhatā ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Saphā kimu',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Saphā kimu',
  incomplete: 'Dayākari pūrna mulya lekhā kimu.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Baḍhā kimu',
  decrement: 'Kamā kimu',
  clear: 'Saphā kimu',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Sabu {0} akhyar lekhā kimu',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Tārā: {0} / {1}',
  clear: 'Mulyāyan saphā kimu',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Nyuntam',
  end: 'Adhikatam',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Phāil khōjā kimu aadtẽ ṭān kimu',
  uploadAll: 'Aplōḍ kimu',
  clearAll: 'Saphā kimu',
  removeFile: 'Kāḍhā kimu: {0}',
  cancelFile: 'Bātil kimu: {0}',
  retryFile: 'Punar chesṭā kimu: {0}',
  filesAdded: 'Phāil joḍā sesa: {0}',
  queued: 'Tiāri',
  uploading: 'Aplōḍ chālu',
  uploaded: 'Aplōḍ sesa',
  error: 'Aplōḍ phel',
  canceled: 'Bātil sesa',
  type: 'Phāil prakār anumati nāi',
  tooSmall: 'Adhik sāna: {0} nyuntam',
  tooLarge: 'Adhik baḍa: {0} adhikatam',
  tooMany: 'Adhik phāil: {0} adhikatam',
  upload: 'Aplōḍ phel',
  remove: 'Kāḍhā phel',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Dastakhat, khāli',
  signed: 'Dastakhat, sesa',
  typeMode: 'Nām lekhā kimu',
  typeLabel: 'Nām',
  clear: 'Saphā kimu',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Rang',
  dialog: 'Rang bāchhā',
  area: 'Rang gāḍhatā aḍe ujjwaltā',
  colors: 'Rang',
  recentColors: 'Nuā byabahār rang',
  noColor: 'Rang nāi',
  apply: 'Lāgu kimu',
  cancel: 'Bātil kimu',
  current: 'Bartamān',
  previous: 'Purba',
  clear: 'Saphā kimu',
  hex: 'Hex',
  switchToSwatches: 'Rang namunā dekhā kimu',
  switchToArea: 'Rang kshetra dekhā kimu',
  saturation: 'Rang gāḍhatā',
  brightness: 'Ujjwaltā',
  hue: 'Rang chhāyā',
  alpha: 'Alphā',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Rang',
  saturation: 'Rang gāḍhatā',
  brightness: 'Ujjwaltā',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Rang chhāyā',
  alpha: 'Alphā',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Saphā kimu',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Rang nāi',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Rang',
  noColor: 'Rang nāi',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Kathā lekhā',
  start: 'Sunā ārambha kimu',
  stop: 'Sunā band kimu',
  unsupported: 'Ī brāujar: kathā chinhā upalabdha nāi',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Jamā kimu',
});
