// Armenian (Eastern) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read. */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'կարմիր'],
  [45, 'նարնջագույն'],
  [70, 'դեղին'],
  [100, 'դեղնականաչ'],
  [155, 'կանաչ'],
  [190, 'երկնագույն'],
  [250, 'կապույտ'],
  [285, 'մանուշակագույն'],
  [330, 'մորեգույն'],
  [345, 'վարդագույն'],
  [361, 'կարմիր'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'կարմիր';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'թափանցիկ';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'շատ մուգ ' : l < 38 ? 'մուգ ' : l > 85 ? 'շատ բաց ' : l > 65 ? 'բաց ' : '';
  let name: string;
  if (l < 6) name = 'սև';
  else if (l > 97) name = 'սպիտակ';
  else if (s < 10) name = `${lightness}մոխրագույն`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'նարնջագույն' || hue === 'կարմիր') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'մոխրավուն ' : s > 85 ? 'վառ ' : ''}${brown ? 'շագանակագույն' : hue}`;
  }
  return color.alpha < 1 ? `${name}, անթափանցությունը՝ ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Մաքրել',
  showPassword: 'Ցուցադրել գաղտնաբառը',
  search: 'Որոնել',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Մաքրել',
  incomplete: 'Մուտքագրեք ամբողջական արժեքը։',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Մեծացնել',
  decrement: 'Փոքրացնել',
  clear: 'Մաքրել',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Մուտքագրեք բոլոր նիշերը (ընդամենը՝ {0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{0} աստղ, առավելագույնը՝ {1}',
  clear: 'Մաքրել գնահատականը',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Նվազագույնը',
  end: 'Առավելագույնը',
  thumb: 'Արժեք {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Ընտրեք ֆայլեր կամ քաշեք դրանք այստեղ',
  uploadAll: 'Վերբեռնել',
  clearAll: 'Մաքրել',
  removeFile: 'Հեռացնել «{0}» ֆայլը',
  cancelFile: 'Չեղարկել «{0}» ֆայլի վերբեռնումը',
  retryFile: 'Նորից փորձել «{0}» ֆայլը',
  filesAdded: 'Ավելացված է {0} ֆայլ',
  preparing: 'Մշակվում է',
  queued: 'Պատրաստ է վերբեռնման',
  uploading: 'Վերբեռնվում է',
  uploaded: 'Վերբեռնված է',
  error: 'Չհաջողվեց վերբեռնել',
  canceled: 'Չեղարկված է',
  type: 'Ֆայլի այս տեսակը չի թույլատրվում',
  tooSmall: 'Ֆայլը չափազանց փոքր է։ Նվազագույն չափը՝ {0}',
  tooLarge: 'Ֆայլը չափազանց մեծ է։ Առավելագույն չափը՝ {0}',
  tooMany: 'Ֆայլերը չափազանց շատ են։ Առավելագույն քանակը՝ {0}',
  upload: 'Չհաջողվեց վերբեռնել',
  remove: 'Չհաջողվեց հեռացնել',
  previewFile: 'Նախադիտել «{0}» ֆայլը',
  downloadFile: 'Ներբեռնել «{0}» ֆայլը',
  rejected: 'Ֆայլը մերժվել է',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Ստորագրություն, դատարկ է',
  signed: 'Ստորագրություն, ստորագրված է',
  typeMode: 'Մուտքագրեք ձեր անունը',
  typeLabel: 'Անուն',
  clear: 'Մաքրել',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Գույն',
  dialog: 'Գույնի ընտրիչ',
  area: 'Հագեցվածություն և պայծառություն',
  colors: 'Գույներ',
  recentColors: 'Վերջին գույները',
  noColor: 'Առանց գույնի',
  apply: 'Կիրառել',
  cancel: 'Չեղարկել',
  current: 'Ընթացիկ',
  previous: 'Նախորդ',
  clear: 'Մաքրել',
  hex: 'Hex կոդ',
  switchToSwatches: 'Ցույց տալ գունանմուշները',
  switchToArea: 'Ցույց տալ գունային դաշտը',
  saturation: 'Հագեցվածություն',
  brightness: 'Պայծառություն',
  hue: 'Երանգ',
  alpha: 'Ալֆա',
  format: 'Գույնի ձևաչափ',
  solid: 'Միագույն',
  gradient: 'Գրադիենտ',
  stop: 'Գունային կետ {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Գույն',
  saturation: 'Հագեցվածություն',
  brightness: 'Պայծառություն',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Երանգ',
  alpha: 'Ալֆա',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Մաքրել',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Առանց գույնի',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Գույներ',
  noColor: 'Առանց գույնի',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Խոսքի փոխարկում տեքստի',
  start: 'Սկսել լսելը',
  stop: 'Դադարեցնել լսելը',
  unsupported: 'Խոսքի ճանաչումը չի աջակցվում այս դիտարկիչում',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Ուղարկել',
});
