// Telugu text of the @salmonui/inputs families.

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description, in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'ఎరుపు'],
  [45, 'నారింజ'],
  [70, 'పసుపు'],
  [100, 'పసుపు పచ్చ'],
  [155, 'ఆకుపచ్చ'],
  [190, 'సియాన్'],
  [250, 'నీలం'],
  [285, 'ఊదా'],
  [330, 'మెజెంటా'],
  [345, 'గులాబీ'],
  [361, 'ఎరుపు'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'ఎరుపు';

/** The color names are nouns, which the adjectives before them do not agree with. */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'పారదర్శకం';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'చాలా ముదురు ' : l < 38 ? 'ముదురు ' : l > 85 ? 'చాలా లేత ' : l > 65 ? 'లేత ' : '';
  let name: string;
  if (l < 6) name = 'నలుపు';
  else if (l > 97) name = 'తెలుపు';
  else if (s < 10) name = `${lightness}బూడిద రంగు`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'నారింజ' || hue === 'ఎరుపు') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'బూడిద ఛాయ గల ' : s > 85 ? 'కాంతివంతమైన ' : ''}${brown ? 'గోధుమ రంగు' : hue}`;
  }
  return color.alpha < 1 ? `${name}, అపారదర్శకత ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'క్లియర్ చేయండి',
  showPassword: 'పాస్‌వర్డ్‌ను చూపించు',
  search: 'వెతకండి',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'క్లియర్ చేయండి',
  incomplete: 'దయచేసి విలువను పూర్తిగా నమోదు చేయండి.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'పెంచండి',
  decrement: 'తగ్గించండి',
  clear: 'క్లియర్ చేయండి',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: '{0} అక్షరాన్ని నమోదు చేయండి', other: 'మొత్తం {0} అక్షరాలను నమోదు చేయండి' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'నక్షత్రాలు: {0} / {1}',
  clear: 'రేటింగ్‌ను క్లియర్ చేయండి',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'కనిష్ఠం',
  end: 'గరిష్ఠం',
  thumb: 'విలువ {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'ఫైళ్లను బ్రౌజ్ చేయండి లేదా ఇక్కడ వదలండి',
  uploadAll: 'అప్‌లోడ్ చేయండి',
  clearAll: 'క్లియర్ చేయండి',
  removeFile: 'తీసివేయండి: {0}',
  cancelFile: 'రద్దు చేయండి: {0}',
  retryFile: 'మళ్లీ ప్రయత్నించండి: {0}',
  filesAdded: { one: '{0} ఫైల్‌ను జోడించారు', other: '{0} ఫైళ్లను జోడించారు' },
  preparing: 'ప్రాసెస్ అవుతోంది',
  queued: 'సిద్ధంగా ఉంది',
  uploading: 'అప్‌లోడ్ అవుతోంది',
  uploaded: 'అప్‌లోడ్ అయింది',
  error: 'అప్‌లోడ్ విఫలమైంది',
  canceled: 'రద్దు చేశారు',
  type: 'ఈ రకమైన ఫైల్‌కు అనుమతి లేదు',
  tooSmall: 'ఫైల్ చాలా చిన్నది. కనిష్ఠం: {0}',
  tooLarge: 'ఫైల్ చాలా పెద్దది. గరిష్ఠం: {0}',
  tooMany: 'ఫైళ్లు చాలా ఎక్కువగా ఉన్నాయి. గరిష్ఠం: {0}',
  upload: 'అప్‌లోడ్ విఫలమైంది',
  remove: 'తీసివేయడం విఫలమైంది',
  previewFile: 'ప్రివ్యూ చూడండి: {0}',
  downloadFile: 'డౌన్‌లోడ్ చేయండి: {0}',
  rejected: 'ఫైల్ తిరస్కరించబడింది',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'సంతకం, ఖాళీ',
  signed: 'సంతకం, సంతకం చేశారు',
  typeMode: 'మీ పేరును టైప్ చేయండి',
  typeLabel: 'పేరు',
  clear: 'క్లియర్ చేయండి',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'రంగు',
  dialog: 'రంగు ఎంపిక సాధనం',
  area: 'వర్ణ సంతృప్తత, ప్రకాశం',
  colors: 'రంగులు',
  recentColors: 'ఇటీవల ఉపయోగించిన రంగులు',
  noColor: 'రంగు లేదు',
  apply: 'వర్తింపజేయండి',
  cancel: 'రద్దు చేయండి',
  current: 'ప్రస్తుత రంగు',
  previous: 'మునుపటి రంగు',
  clear: 'క్లియర్ చేయండి',
  hex: 'Hex',
  switchToSwatches: 'రంగు నమూనాలను చూపండి',
  switchToArea: 'రంగు ప్రాంతాన్ని చూపండి',
  saturation: 'వర్ణ సంతృప్తత',
  brightness: 'ప్రకాశం',
  hue: 'వర్ణఛాయ',
  alpha: 'అపారదర్శకత',
  format: 'రంగు ఫార్మాట్',
  solid: 'ఒకే రంగు',
  gradient: 'గ్రేడియంట్',
  stop: 'రంగు స్టాప్ {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'రంగు',
  saturation: 'వర్ణ సంతృప్తత',
  brightness: 'ప్రకాశం',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'వర్ణఛాయ',
  alpha: 'అపారదర్శకత',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'క్లియర్ చేయండి',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'రంగు లేదు',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'రంగులు',
  noColor: 'రంగు లేదు',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'మాటలను వచనంగా మార్చడం',
  start: 'వినడం ప్రారంభించండి',
  stop: 'వినడం ఆపివేయండి',
  unsupported: 'ఈ బ్రౌజర్‌లో మాటల గుర్తింపు అందుబాటులో లేదు',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'సమర్పించండి',
});
