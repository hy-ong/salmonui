// Malayalam text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read. */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'ചുവപ്പ്'],
  [45, 'ഓറഞ്ച്'],
  [70, 'മഞ്ഞ'],
  [100, 'മഞ്ഞപ്പച്ച'],
  [155, 'പച്ച'],
  [190, 'സിയാൻ'],
  [250, 'നീല'],
  [285, 'പർപ്പിൾ'],
  [330, 'മജന്ത'],
  [345, 'പിങ്ക്'],
  [361, 'ചുവപ്പ്'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'ചുവപ്പ്';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'സുതാര്യം';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'വളരെ കടുത്ത ' : l < 38 ? 'കടുത്ത ' : l > 85 ? 'വളരെ ഇളം ' : l > 65 ? 'ഇളം ' : '';
  let name: string;
  if (l < 6) name = 'കറുപ്പ്';
  else if (l > 97) name = 'വെള്ള';
  else if (s < 10) name = `${lightness}ചാരനിറം`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'ഓറഞ്ച്' || hue === 'ചുവപ്പ്') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'ചാരനിറം കലർന്ന ' : s > 85 ? 'തിളക്കമുള്ള ' : ''}${brown ? 'തവിട്ട്' : hue}`;
  }
  return color.alpha < 1 ? `${name}, അതാര്യത ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'മായ്ക്കുക',
  showPassword: 'പാസ്‌വേഡ് കാണിക്കുക',
  search: 'തിരയുക',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'മായ്ക്കുക',
  incomplete: 'മൂല്യം പൂർണ്ണമായി നൽകുക.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'കൂട്ടുക',
  decrement: 'കുറയ്ക്കുക',
  clear: 'മായ്ക്കുക',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'എല്ലാ പ്രതീകങ്ങളും നൽകുക (ആകെ {0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'നക്ഷത്രങ്ങൾ: {0} / {1}',
  clear: 'റേറ്റിംഗ് മായ്ക്കുക',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'ഏറ്റവും കുറവ്',
  end: 'ഏറ്റവും കൂടുതൽ',
  thumb: 'മൂല്യം {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'ഫയലുകൾ തിരഞ്ഞെടുക്കുക അല്ലെങ്കിൽ ഇവിടെ ഇടുക',
  uploadAll: 'അപ്‌ലോഡ് ചെയ്യുക',
  clearAll: 'മായ്ക്കുക',
  removeFile: '{0} നീക്കം ചെയ്യുക',
  cancelFile: 'റദ്ദാക്കുക: {0}',
  retryFile: 'വീണ്ടും ശ്രമിക്കുക: {0}',
  filesAdded: { one: '{0} ഫയൽ ചേർത്തു', other: '{0} ഫയലുകൾ ചേർത്തു' },
  preparing: 'പ്രോസസ്സ് ചെയ്യുന്നു',
  queued: 'തയ്യാർ',
  uploading: 'അപ്‌ലോഡ് ചെയ്യുന്നു',
  uploaded: 'അപ്‌ലോഡ് ചെയ്തു',
  error: 'അപ്‌ലോഡ് പരാജയപ്പെട്ടു',
  canceled: 'റദ്ദാക്കി',
  type: 'ഈ തരം ഫയൽ അനുവദനീയമല്ല',
  tooSmall: 'ഫയൽ വളരെ ചെറുതാണ് (കുറഞ്ഞത് {0})',
  tooLarge: 'ഫയൽ വളരെ വലുതാണ് (പരമാവധി {0})',
  tooMany: 'ഫയലുകളുടെ എണ്ണം കൂടുതലാണ് (പരമാവധി {0})',
  upload: 'അപ്‌ലോഡ് പരാജയപ്പെട്ടു',
  remove: 'നീക്കം ചെയ്യാനായില്ല',
  previewFile: 'പ്രിവ്യൂ ചെയ്യുക: {0}',
  downloadFile: 'ഡൗൺലോഡ് ചെയ്യുക: {0}',
  rejected: 'ഫയൽ നിരസിച്ചു',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'ഒപ്പ്, ശൂന്യം',
  signed: 'ഒപ്പ്, ഒപ്പിട്ടു',
  typeMode: 'നിങ്ങളുടെ പേര് ടൈപ്പ് ചെയ്യുക',
  typeLabel: 'പേര്',
  clear: 'മായ്ക്കുക',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'നിറം',
  dialog: 'നിറം തിരഞ്ഞെടുക്കൽ',
  area: 'വർണ്ണസാന്ദ്രതയും തെളിച്ചവും',
  colors: 'നിറങ്ങൾ',
  recentColors: 'അടുത്തിടെ ഉപയോഗിച്ച നിറങ്ങൾ',
  noColor: 'നിറമില്ല',
  apply: 'പ്രയോഗിക്കുക',
  cancel: 'റദ്ദാക്കുക',
  current: 'നിലവിലുള്ളത്',
  previous: 'മുമ്പത്തേത്',
  clear: 'മായ്ക്കുക',
  hex: 'ഹെക്സ്',
  switchToSwatches: 'നിറസാമ്പിളുകൾ കാണിക്കുക',
  switchToArea: 'വർണ്ണമേഖല കാണിക്കുക',
  saturation: 'വർണ്ണസാന്ദ്രത',
  brightness: 'തെളിച്ചം',
  hue: 'വർണ്ണഭേദം',
  alpha: 'ആൽഫ',
  format: 'നിറത്തിന്റെ ഫോർമാറ്റ്',
  solid: 'ഒറ്റ നിറം',
  gradient: 'ഗ്രേഡിയന്റ്',
  stop: 'കളർ സ്റ്റോപ്പ് {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'നിറം',
  saturation: 'വർണ്ണസാന്ദ്രത',
  brightness: 'തെളിച്ചം',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'വർണ്ണഭേദം',
  alpha: 'ആൽഫ',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'മായ്ക്കുക',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'നിറമില്ല',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'നിറങ്ങൾ',
  noColor: 'നിറമില്ല',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'സംസാരം ടെക്സ്റ്റാക്കൽ',
  start: 'കേൾക്കാൻ തുടങ്ങുക',
  stop: 'കേൾക്കുന്നത് നിർത്തുക',
  unsupported: 'ഈ ബ്രൗസർ സംസാരം തിരിച്ചറിയുന്നതിനെ പിന്തുണയ്ക്കുന്നില്ല',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'സമർപ്പിക്കുക',
});
