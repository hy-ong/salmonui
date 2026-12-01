// Kuvi (Telugu script) text of the @salmonui/inputs families.
// Transcribed word by word from the Latin-script kxv pack.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read. */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'నాలి'],
  [45, 'కమలా'],
  [70, 'హలదిఆ'],
  [100, 'హలదిఆ సబుజ'],
  [155, 'సబుజ'],
  [190, 'ఆకాసీ'],
  [250, 'నిల'],
  [285, 'బైగని'],
  [330, 'గాఢ గొలాపి'],
  [345, 'గొలాపి'],
  [361, 'నాలి'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'నాలి';

// The color first, then its saturation and lightness after commas.
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'స్వఛ';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ', బహుత్ గాఢ' : l < 38 ? ', గాఢ' : l > 85 ? ', బహుత్ హల్కా' : l > 65 ? ', హల్కా' : '';
  let name: string;
  if (l < 6) name = 'కలా';
  else if (l > 97) name = 'ధలా';
  else if (s < 10) name = `ధూసర్${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'కమలా' || hue === 'నాలి') && l < 38 && s < 85;
    name = `${brown ? 'బాదామి' : hue}${s < 35 ? ', ధూసర్ ఛాయా' : s > 85 ? ', ఉజ్జ్వల్' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, అస్వఛతా ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'సఫా కిము',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'సఫా కిము',
  incomplete: 'దయాకరి పూర్న ముల్య లెఖా కిము.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'బఢా కిము',
  decrement: 'కమా కిము',
  clear: 'సఫా కిము',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'సబు {0} అఖ్యర్ లెఖా కిము',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'తారా: {0} / {1}',
  clear: 'ముల్యాయన్ సఫా కిము',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'న్యుంతమ్',
  end: 'అధికతమ్',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'ఫాఇల్ ఖోజా కిము ఆద్తెఁ టాన్ కిము',
  uploadAll: 'అప్లోడ్ కిము',
  clearAll: 'సఫా కిము',
  removeFile: 'కాఢా కిము: {0}',
  cancelFile: 'బాతిల్ కిము: {0}',
  retryFile: 'పునర్ చెస్టా కిము: {0}',
  filesAdded: 'ఫాఇల్ జొడా సెస: {0}',
  queued: 'తిఆరి',
  uploading: 'అప్లోడ్ చాలు',
  uploaded: 'అప్లోడ్ సెస',
  error: 'అప్లోడ్ ఫెల్',
  canceled: 'బాతిల్ సెస',
  type: 'ఫాఇల్ ప్రకార్ అనుమతి నాఇ',
  tooSmall: 'అధిక్ సాన: {0} న్యుంతమ్',
  tooLarge: 'అధిక్ బడ: {0} అధికతమ్',
  tooMany: 'అధిక్ ఫాఇల్: {0} అధికతమ్',
  upload: 'అప్లోడ్ ఫెల్',
  remove: 'కాఢా ఫెల్',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'దస్తఖత్, ఖాలి',
  signed: 'దస్తఖత్, సెస',
  typeMode: 'నామ్ లెఖా కిము',
  typeLabel: 'నామ్',
  clear: 'సఫా కిము',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'రంగ్',
  dialog: 'రంగ్ బాఛా',
  area: 'రంగ్ గాఢతా అడె ఉజ్జ్వల్తా',
  colors: 'రంగ్',
  recentColors: 'నుఆ బ్యబహార్ రంగ్',
  noColor: 'రంగ్ నాఇ',
  apply: 'లాగు కిము',
  cancel: 'బాతిల్ కిము',
  current: 'బర్తమాన్',
  previous: 'పుర్బ',
  clear: 'సఫా కిము',
  hex: 'హెక్స్',
  switchToSwatches: 'రంగ్ నమునా దెఖా కిము',
  switchToArea: 'రంగ్ క్షెత్ర దెఖా కిము',
  saturation: 'రంగ్ గాఢతా',
  brightness: 'ఉజ్జ్వల్తా',
  hue: 'రంగ్ ఛాయా',
  alpha: 'అల్ఫా',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'రంగ్',
  saturation: 'రంగ్ గాఢతా',
  brightness: 'ఉజ్జ్వల్తా',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'రంగ్ ఛాయా',
  alpha: 'అల్ఫా',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'సఫా కిము',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'రంగ్ నాఇ',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'రంగ్',
  noColor: 'రంగ్ నాఇ',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'కథా లెఖా',
  start: 'సునా ఆరంభ కిము',
  stop: 'సునా బంద్ కిము',
  unsupported: 'ఈ బ్రాఉజర్: కథా చింహా ఉపలబ్ధ నాఇ',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'జమా కిము',
});
