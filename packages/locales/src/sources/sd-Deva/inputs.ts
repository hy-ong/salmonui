// Sindhi (Devanagari script) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const RED = 'ॻाढ़ो';
const ORANGE = 'नारंगी';

// Every name and adjective is masculine, like "रंगु" (color).
const HUES: readonly (readonly [number, string])[] = [
  [15, RED],
  [45, ORANGE],
  [70, 'पीलो'],
  [100, 'पीलाण माइल साओ'],
  [155, 'साओ'],
  [190, 'फ़ीरोज़ी'],
  [250, 'नीरो'],
  [285, 'वांङणाई'],
  [330, 'मैजेंटा'],
  [345, 'गुलाबी'],
  [361, RED],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? RED;

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'शफ़ाफ़';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'तमाम गहिरो ' : l < 38 ? 'गहिरो ' : l > 85 ? 'तमाम हलको ' : l > 65 ? 'हलको ' : '';
  let name: string;
  if (l < 6) name = 'कारो';
  else if (l > 97) name = 'अछो';
  else if (s < 10) name = `${lightness}सुरमई`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === ORANGE || hue === RED) && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'सुरमई माइल ' : s > 85 ? 'शोख़ ' : ''}${brown ? 'नासी' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ग़ैर शफ़ाफ़ियत ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'साफ़ करियो',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'साफ़ करियो',
  incomplete: 'क़दुरु मुकमल करियो.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'वधायो',
  decrement: 'घटायो',
  clear: 'साफ़ करियो',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: '{0} अखरु लिखो', other: 'सभेई {0} अखर लिखो' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'तारा: {1} मां {0}',
  clear: 'दरजाबंदी साफ़ करियो',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'घटि में घटि',
  end: 'वधि में वधि',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'फ़ाइलूं चूंडियो या हिते छिके आणियो',
  uploadAll: 'अपलोड करियो',
  clearAll: 'साफ़ करियो',
  removeFile: 'हटायो: {0}',
  cancelFile: 'रद करियो: {0}',
  retryFile: 'ॿीहर कोशिश करियो: {0}',
  filesAdded: { one: '{0} फ़ाइल शामिल थी', other: '{0} फ़ाइलूं शामिल थियूं' },
  queued: 'तयार',
  uploading: 'अपलोड थी रही आहे',
  uploaded: 'अपलोड थी वेई',
  error: 'अपलोड नाकाम थियो',
  canceled: 'रद कई वेई',
  type: 'हिन क़िस्म जी फ़ाइल जी इजाज़त नाहे',
  tooSmall: 'घटि में घटि साइज़: {0}',
  tooLarge: 'वधि में वधि साइज़: {0}',
  tooMany: 'वधि में वधि फ़ाइलूं: {0}',
  upload: 'अपलोड नाकाम थियो',
  remove: 'हटाइणु नाकाम थियो',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'सही, ख़ाली',
  signed: 'सही, थियल',
  typeMode: 'पंहिंजो नालो लिखो',
  typeLabel: 'नालो',
  clear: 'साफ़ करियो',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'रंगु',
  dialog: 'रंग जी चूंड',
  area: 'रंग जी गहिराई ऐं रोशनी',
  colors: 'रंगनि जी फ़िहरिस्त',
  recentColors: 'ताज़ो इस्तेमाल थियल रंग',
  noColor: 'कोबि रंगु नाहे',
  apply: 'लाॻू करियो',
  cancel: 'रद करियो',
  current: 'मौजूदा',
  previous: 'पोयों',
  clear: 'साफ़ करियो',
  hex: 'Hex',
  switchToSwatches: 'रंगनि जा नमूना ॾेखारियो',
  switchToArea: 'रंग जो मैदानु ॾेखारियो',
  saturation: 'रंग जी गहिराई',
  brightness: 'रोशनी',
  hue: 'रंग जो क़िस्मु',
  alpha: 'अल्फ़ा',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'रंगु',
  saturation: 'रंग जी गहिराई',
  brightness: 'रोशनी',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'रंग जो क़िस्मु',
  alpha: 'अल्फ़ा',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'साफ़ करियो',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'कोबि रंगु नाहे',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'रंगनि जी फ़िहरिस्त',
  noColor: 'कोबि रंगु नाहे',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'आवाज़ खे लिखत में बदलायो',
  start: 'ॿुधणु शुरू करियो',
  stop: 'ॿुधणु बंद करियो',
  unsupported: 'हिन ब्राउज़र में आवाज़ जी सुञाणप जी सहूलत मौजूद नाहे',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'जमा करायो',
});
