// Khmer text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'ក្រហម'],
  [45, 'ទឹកក្រូច'],
  [70, 'លឿង'],
  [100, 'លឿងបៃតង'],
  [155, 'បៃតង'],
  [190, 'ស៊ីយ៉ាន'],
  [250, 'ខៀវ'],
  [285, 'ស្វាយ'],
  [330, 'ម៉ាជេនតា'],
  [345, 'ផ្កាឈូក'],
  [361, 'ក្រហម'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'ក្រហម';

// The words that describe a color follow its name.
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'ថ្លា';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'ចាស់ខ្លាំង' : l < 38 ? 'ចាស់' : l > 85 ? 'ខ្ចីខ្លាំង' : l > 65 ? 'ខ្ចី' : '';
  let name: string;
  if (l < 6) name = 'ខ្មៅ';
  else if (l > 97) name = 'ស';
  else if (s < 10) name = `ប្រផេះ${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'ទឹកក្រូច' || hue === 'ក្រហម') && l < 38 && s < 85;
    name = `${brown ? 'ត្នោត' : hue}${lightness}${s < 35 ? ' លាយប្រផេះ' : s > 85 ? ' ស្រស់' : ''}`;
  }
  return color.alpha < 1 ? `${name}, ភាពស្រអាប់ ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'សម្អាត',
  showPassword: 'បង្ហាញពាក្យសម្ងាត់',
  search: 'ស្វែងរក',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'សម្អាត',
  incomplete: 'សូមបំពេញតម្លៃឱ្យគ្រប់។',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'បង្កើន',
  decrement: 'បន្ថយ',
  clear: 'សម្អាត',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'សូមបញ្ចូលឱ្យគ្រប់ {0} តួអក្សរ',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'ផ្កាយ {0} នៃ {1}',
  clear: 'សម្អាតការវាយតម្លៃ',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'អប្បបរមា',
  end: 'អតិបរមា',
  thumb: 'តម្លៃ {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'រកមើល ឬទម្លាក់ឯកសារនៅទីនេះ',
  uploadAll: 'ផ្ទុកឡើង',
  clearAll: 'សម្អាត',
  removeFile: 'ដក {0} ចេញ',
  cancelFile: 'បោះបង់ {0}',
  retryFile: 'ព្យាយាមម្ដងទៀត៖ {0}',
  filesAdded: 'បានបន្ថែមឯកសារចំនួន {0}',
  preparing: 'កំពុងដំណើរការ',
  queued: 'រួចរាល់សម្រាប់ផ្ទុកឡើង',
  uploading: 'កំពុងផ្ទុកឡើង',
  uploaded: 'បានផ្ទុកឡើង',
  error: 'ផ្ទុកឡើងមិនបាន',
  canceled: 'បានបោះបង់',
  type: 'មិនអនុញ្ញាតប្រភេទឯកសារនេះទេ',
  tooSmall: 'តូចជាង {0}',
  tooLarge: 'ធំជាង {0}',
  tooMany: 'ឯកសារលើសពីចំនួន {0}',
  upload: 'ផ្ទុកឡើងមិនបាន',
  remove: 'ដកចេញមិនបាន',
  previewFile: 'មើល {0} ជាមុន',
  downloadFile: 'ទាញយក {0}',
  rejected: 'ឯកសារត្រូវបានបដិសេធ',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'ហត្ថលេខា, ទទេ',
  signed: 'ហត្ថលេខា, បានចុះហត្ថលេខា',
  typeMode: 'វាយឈ្មោះរបស់អ្នក',
  typeLabel: 'ឈ្មោះ',
  clear: 'សម្អាត',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'ពណ៌',
  dialog: 'ឧបករណ៍ជ្រើសរើសពណ៌',
  area: 'កម្រិតឆ្អែតពណ៌ និងពន្លឺ',
  colors: 'បញ្ជីពណ៌',
  recentColors: 'ពណ៌ថ្មីៗ',
  noColor: 'គ្មានពណ៌',
  apply: 'អនុវត្ត',
  cancel: 'បោះបង់',
  current: 'បច្ចុប្បន្ន',
  previous: 'មុន',
  clear: 'សម្អាត',
  hex: 'Hex',
  switchToSwatches: 'បង្ហាញគំរូពណ៌',
  switchToArea: 'បង្ហាញផ្ទៃពណ៌',
  saturation: 'កម្រិតឆ្អែតពណ៌',
  brightness: 'ពន្លឺ',
  hue: 'គុណពណ៌',
  alpha: 'ភាពស្រអាប់',
  format: 'ទម្រង់ពណ៌',
  solid: 'ពណ៌តែមួយ',
  gradient: 'ពណ៌ជម្រាល',
  stop: 'ចំណុចពណ៌ {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'ពណ៌',
  saturation: 'កម្រិតឆ្អែតពណ៌',
  brightness: 'ពន្លឺ',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'គុណពណ៌',
  alpha: 'ភាពស្រអាប់',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'សម្អាត',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'គ្មានពណ៌',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'បញ្ជីពណ៌',
  noColor: 'គ្មានពណ៌',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'បម្លែងសំឡេងទៅជាអក្សរ',
  start: 'ចាប់ផ្ដើមស្ដាប់',
  stop: 'ឈប់ស្ដាប់',
  unsupported: 'កម្មវិធីរុករកនេះមិនគាំទ្រការសម្គាល់សំឡេងទេ',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'ដាក់ស្នើ',
});
