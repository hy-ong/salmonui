// Gujarati text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// The names agree with the masculine noun "રંગ" (color).
const HUES: readonly (readonly [number, string])[] = [
  [15, 'લાલ'],
  [45, 'નારંગી'],
  [70, 'પીળો'],
  [100, 'પીળાશ પડતો લીલો'],
  [155, 'લીલો'],
  [190, 'સ્યાન'],
  [250, 'વાદળી'],
  [285, 'જાંબલી'],
  [330, 'મજેન્ટા'],
  [345, 'ગુલાબી'],
  [361, 'લાલ'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'લાલ';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'પારદર્શક';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'ખૂબ ઘેરો ' : l < 38 ? 'ઘેરો ' : l > 85 ? 'ખૂબ આછો ' : l > 65 ? 'આછો ' : '';
  let name: string;
  if (l < 6) name = 'કાળો';
  else if (l > 97) name = 'સફેદ';
  else if (s < 10) name = `${lightness}રાખોડી`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'નારંગી' || hue === 'લાલ') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'રાખોડી ઝાંયવાળો ' : s > 85 ? 'ચમકદાર ' : ''}${brown ? 'કથ્થઈ' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% અપારદર્શક` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'સાફ કરો',
  showPassword: 'પાસવર્ડ બતાવો',
  search: 'શોધો',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'સાફ કરો',
  incomplete: 'કૃપા કરીને મૂલ્ય પૂર્ણ કરો.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'વધારો',
  decrement: 'ઘટાડો',
  clear: 'સાફ કરો',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: '{0} અક્ષર દાખલ કરો', other: 'બધા {0} અક્ષરો દાખલ કરો' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{1}માંથી {0} સ્ટાર',
  clear: 'રેટિંગ સાફ કરો',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'ન્યૂનતમ',
  end: 'મહત્તમ',
  thumb: 'મૂલ્ય {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'ફાઇલો પસંદ કરો અથવા અહીં મૂકો',
  uploadAll: 'અપલોડ કરો',
  clearAll: 'સાફ કરો',
  removeFile: 'દૂર કરો: {0}',
  cancelFile: 'રદ કરો: {0}',
  retryFile: 'ફરી પ્રયાસ કરો: {0}',
  filesAdded: { one: '{0} ફાઇલ ઉમેરી', other: '{0} ફાઇલો ઉમેરી' },
  preparing: 'પ્રક્રિયા ચાલુ છે',
  queued: 'તૈયાર',
  uploading: 'અપલોડ થઈ રહ્યું છે',
  uploaded: 'અપલોડ થયું',
  error: 'અપલોડ નિષ્ફળ થયું',
  canceled: 'રદ કર્યું',
  type: 'આ પ્રકારની ફાઇલને મંજૂરી નથી',
  tooSmall: '{0} કરતાં નાની',
  tooLarge: '{0} કરતાં મોટી',
  tooMany: { one: '{0} કરતાં વધુ ફાઇલ', other: '{0} કરતાં વધુ ફાઇલો' },
  upload: 'અપલોડ નિષ્ફળ થયું',
  remove: 'દૂર કરી શકાયું નથી',
  previewFile: 'પ્રીવ્યૂ કરો: {0}',
  downloadFile: 'ડાઉનલોડ કરો: {0}',
  rejected: 'ફાઇલ નકારવામાં આવી',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'સહી, ખાલી',
  signed: 'સહી, સહી કરેલી છે',
  typeMode: 'તમારું નામ ટાઇપ કરો',
  typeLabel: 'નામ',
  clear: 'સાફ કરો',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'રંગ',
  dialog: 'રંગ પસંદગીકાર',
  area: 'સંતૃપ્તિ અને તેજ',
  colors: 'રંગો',
  recentColors: 'તાજેતરના રંગો',
  noColor: 'કોઈ રંગ નથી',
  apply: 'લાગુ કરો',
  cancel: 'રદ કરો',
  current: 'વર્તમાન',
  previous: 'પાછલો',
  clear: 'સાફ કરો',
  hex: 'હેક્સ',
  switchToSwatches: 'રંગના નમૂના બતાવો',
  switchToArea: 'રંગ ક્ષેત્ર બતાવો',
  saturation: 'સંતૃપ્તિ',
  brightness: 'તેજ',
  hue: 'રંગછટા',
  alpha: 'આલ્ફા',
  format: 'રંગ ફૉર્મેટ',
  solid: 'એકરંગી',
  gradient: 'ગ્રેડિયન્ટ',
  stop: 'રંગ સ્ટોપ {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'રંગ',
  saturation: 'સંતૃપ્તિ',
  brightness: 'તેજ',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'રંગછટા',
  alpha: 'આલ્ફા',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'સાફ કરો',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'કોઈ રંગ નથી',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'રંગો',
  noColor: 'કોઈ રંગ નથી',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'વાણીથી ટેક્સ્ટ',
  start: 'સાંભળવાનું શરૂ કરો',
  stop: 'સાંભળવાનું બંધ કરો',
  unsupported: 'આ બ્રાઉઝરમાં વાણી ઓળખ સમર્થિત નથી',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'સબમિટ કરો',
});
