// Pashto text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Every name and adjective is masculine, like "رنګ" (color).
const HUES: readonly (readonly [number, string])[] = [
  [15, 'سور'],
  [45, 'نارنجي'],
  [70, 'ژېړ'],
  [100, 'ژېړبخن زرغون'],
  [155, 'زرغون'],
  [190, 'فیروزي'],
  [250, 'آبي'],
  [285, 'ارغواني'],
  [330, 'مجنټا'],
  [345, 'ګلابي'],
  [361, 'سور'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'سور';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'روڼ';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'ډېر تیاره ' : l < 38 ? 'تیاره ' : l > 85 ? 'ډېر روښانه ' : l > 65 ? 'روښانه ' : '';
  let name: string;
  if (l < 6) name = 'تور';
  else if (l > 97) name = 'سپین';
  else if (s < 10) name = `${lightness}خړ`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'نارنجي' || hue === 'سور') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'خړبخن ' : s > 85 ? 'ځلاند ' : ''}${brown ? 'نسواري' : hue}`;
  }
  return color.alpha < 1 ? `${name}، ناروڼتیا ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'پاکول',
  showPassword: 'پټنوم ښکاره کړئ',
  search: 'لټون',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'پاکول',
  incomplete: 'ارزښت بشپړ کړئ.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'ډېرول',
  decrement: 'کمول',
  clear: 'پاکول',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: '{0} توری ولیکئ', other: 'ټول {0} توري ولیکئ' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'ستوري: {0} له {1} څخه',
  clear: 'درجه پاکول',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'اصغري ارزښت',
  end: 'اعظمي ارزښت',
  thumb: '{0} ارزښت',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'فایلونه وټاکئ یا یې دلته راکش کړئ',
  uploadAll: 'اپلوډول',
  clearAll: 'پاکول',
  removeFile: 'لرې کول: {0}',
  cancelFile: 'لغوه کول: {0}',
  retryFile: 'بیا هڅه کول: {0}',
  filesAdded: { one: '{0} فایل زیات شو', other: '{0} فایلونه زیات شول' },
  preparing: 'د پروسس په حال کې',
  queued: 'چمتو دی',
  uploading: 'اپلوډېږي',
  uploaded: 'اپلوډ شو',
  error: 'اپلوډول ناکام شول',
  canceled: 'لغوه شو',
  type: 'د دې ډول فایل اجازه نشته',
  tooSmall: 'له {0} څخه کوچنی دی',
  tooLarge: 'له {0} څخه لوی دی',
  tooMany: { one: 'له {0} فایل څخه زیات دي', other: 'له {0} فایلونو څخه زیات دي' },
  upload: 'اپلوډول ناکام شول',
  remove: 'لرې کول ناکام شول',
  previewFile: 'مخکتنه: {0}',
  downloadFile: 'ډاونلوډ کول: {0}',
  rejected: 'فایل رد شو',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'لاسلیک، تش',
  signed: 'لاسلیک، لاسلیک شوی',
  typeMode: 'خپل نوم ولیکئ',
  typeLabel: 'نوم',
  clear: 'پاکول',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'رنګ',
  dialog: 'د رنګ ټاکونکی',
  area: 'د رنګ ډکوالی او روښانتیا',
  colors: 'رنګونه',
  recentColors: 'وروستي کارول شوي رنګونه',
  noColor: 'بې رنګه',
  apply: 'پلي کول',
  cancel: 'لغوه کول',
  current: 'اوسنی',
  previous: 'مخکینی',
  clear: 'پاکول',
  hex: 'Hex',
  switchToSwatches: 'د رنګونو بېلګې ښودل',
  switchToArea: 'د رنګ ساحه ښودل',
  saturation: 'د رنګ ډکوالی',
  brightness: 'روښانتیا',
  hue: 'د رنګ ډول',
  alpha: 'الفا',
  format: 'د رنګ بڼه',
  solid: 'یو رنګ',
  gradient: 'تدریجي رنګ',
  stop: 'د رنګ ټکی {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'رنګ',
  saturation: 'د رنګ ډکوالی',
  brightness: 'روښانتیا',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'د رنګ ډول',
  alpha: 'الفا',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'پاکول',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'بې رنګه',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'رنګونه',
  noColor: 'بې رنګه',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'په متن د غږ اړول',
  start: 'اورېدل پیلول',
  stop: 'اورېدل درول',
  unsupported: 'په دې براوزر کې د غږ پېژندنه نشته',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'سپارل',
});
