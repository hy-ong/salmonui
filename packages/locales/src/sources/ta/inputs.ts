// Tamil text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'சிவப்பு'],
  [45, 'ஆரஞ்சு'],
  [70, 'மஞ்சள்'],
  [100, 'மஞ்சள் கலந்த பச்சை'],
  [155, 'பச்சை'],
  [190, 'நீலப்பச்சை'],
  [250, 'நீலம்'],
  [285, 'ஊதா'],
  [330, 'மெஜந்தா'],
  [345, 'இளஞ்சிவப்பு'],
  [361, 'சிவப்பு'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'சிவப்பு';

// Tamil puts the descriptions before the color.
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'ஒளிபுகும் நிறம்';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'மிக அடர் ' : l < 38 ? 'அடர் ' : l > 85 ? 'மிக வெளிர் ' : l > 65 ? 'வெளிர் ' : '';
  let name: string;
  if (l < 6) name = 'கருப்பு';
  else if (l > 97) name = 'வெள்ளை';
  else if (s < 10) name = `${lightness}சாம்பல்`;
  else {
    const hue = hueName(color.hue);
    const brown = (color.hue < 45 || color.hue >= 345) && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'சாம்பல் கலந்த ' : s > 85 ? 'பளிச்சென்ற ' : ''}${brown ? 'பழுப்பு' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ஒளிபுகாமை ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'அழி',
  showPassword: 'கடவுச்சொல்லைக் காட்டு',
  search: 'தேடு',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'அழி',
  incomplete: 'மதிப்பை முழுமையாக உள்ளிடவும்.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'அதிகரி',
  decrement: 'குறை',
  clear: 'அழி',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: '{0} எழுத்துக்குறியையும் உள்ளிடவும்', other: 'அனைத்து {0} எழுத்துக்குறிகளையும் உள்ளிடவும்' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0} / {1} நட்சத்திரம்', other: '{0} / {1} நட்சத்திரங்கள்' },
  clear: 'மதிப்பீட்டை அழி',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'குறைந்தபட்சம்',
  end: 'அதிகபட்சம்',
  thumb: 'மதிப்பு {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'கோப்புகளைத் தேர்ந்தெடுக்கவும் அல்லது இங்கே இழுத்து விடவும்',
  uploadAll: 'பதிவேற்று',
  clearAll: 'அழி',
  removeFile: 'அகற்று: {0}',
  cancelFile: 'ரத்துசெய்: {0}',
  retryFile: 'மீண்டும் முயல்: {0}',
  filesAdded: { one: '{0} கோப்பு சேர்க்கப்பட்டது', other: '{0} கோப்புகள் சேர்க்கப்பட்டன' },
  preparing: 'செயலாக்கப்படுகிறது',
  queued: 'தயார்',
  uploading: 'பதிவேற்றப்படுகிறது',
  uploaded: 'பதிவேற்றப்பட்டது',
  error: 'பதிவேற்றம் தோல்வியடைந்தது',
  canceled: 'ரத்துசெய்யப்பட்டது',
  type: 'இந்தக் கோப்பு வகை அனுமதிக்கப்படவில்லை',
  tooSmall: 'குறைந்தபட்ச அளவைவிடச் சிறியது: {0}',
  tooLarge: 'அதிகபட்ச அளவைவிடப் பெரியது: {0}',
  tooMany: 'கோப்புகளின் எண்ணிக்கை வரம்பைத் தாண்டியது: {0}',
  upload: 'பதிவேற்றம் தோல்வியடைந்தது',
  remove: 'அகற்ற முடியவில்லை',
  previewFile: 'முன்னோட்டம் காட்டு: {0}',
  downloadFile: 'பதிவிறக்கு: {0}',
  rejected: 'கோப்பு நிராகரிக்கப்பட்டது',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'கையொப்பம், காலியாக உள்ளது',
  signed: 'கையொப்பம், இடப்பட்டது',
  typeMode: 'உங்கள் பெயரைத் தட்டச்சு செய்யவும்',
  typeLabel: 'பெயர்',
  clear: 'அழி',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'நிறம்',
  dialog: 'நிறத் தேர்வி',
  area: 'நிறச்செறிவு மற்றும் ஒளிர்வு',
  colors: 'நிறங்கள்',
  recentColors: 'சமீபத்திய நிறங்கள்',
  noColor: 'நிறம் இல்லை',
  apply: 'பயன்படுத்து',
  cancel: 'ரத்துசெய்',
  current: 'தற்போதையது',
  previous: 'முந்தையது',
  clear: 'அழி',
  hex: 'Hex',
  switchToSwatches: 'நிற மாதிரிகளைக் காட்டு',
  switchToArea: 'நிறப் பகுதியைக் காட்டு',
  saturation: 'நிறச்செறிவு',
  brightness: 'ஒளிர்வு',
  hue: 'நிறச்சாயல்',
  alpha: 'ஒளிபுகாமை',
  format: 'நிற வடிவம்',
  solid: 'ஒற்றை நிறம்',
  gradient: 'சாய்வுநிறம்',
  stop: 'நிற நிறுத்தம் {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'நிறம்',
  saturation: 'நிறச்செறிவு',
  brightness: 'ஒளிர்வு',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'நிறச்சாயல்',
  alpha: 'ஒளிபுகாமை',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'அழி',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'நிறம் இல்லை',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'நிறங்கள்',
  noColor: 'நிறம் இல்லை',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'பேச்சிலிருந்து உரை',
  start: 'கேட்கத் தொடங்கு',
  stop: 'கேட்பதை நிறுத்து',
  unsupported: 'இந்த உலாவியில் பேச்சு அறிதல் ஆதரிக்கப்படவில்லை',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'சமர்ப்பி',
});
