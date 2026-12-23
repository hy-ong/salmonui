// Georgian (Mkhedruli) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'წითელი'],
  [45, 'ნარინჯისფერი'],
  [70, 'ყვითელი'],
  [100, 'მოყვითალო-მწვანე'],
  [155, 'მწვანე'],
  [190, 'ცისფერი'],
  [250, 'ლურჯი'],
  [285, 'იისფერი'],
  [330, 'ფუქსიისფერი'],
  [345, 'ვარდისფერი'],
  [361, 'წითელი'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'წითელი';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'გამჭვირვალე';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'ძალიან მუქი ' : l < 38 ? 'მუქი ' : l > 85 ? 'ძალიან ღია ' : l > 65 ? 'ღია ' : '';
  let name: string;
  if (l < 6) name = 'შავი';
  else if (l > 97) name = 'თეთრი';
  else if (s < 10) name = `${lightness}ნაცრისფერი`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'ნარინჯისფერი' || hue === 'წითელი') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'მონაცრისფრო ' : s > 85 ? 'კაშკაშა ' : ''}${brown ? 'ყავისფერი' : hue}`;
  }
  return color.alpha < 1 ? `${name}, გაუმჭვირვალობა ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'გასუფთავება',
  showPassword: 'პაროლის ჩვენება',
  search: 'ძიება',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'გასუფთავება',
  incomplete: 'შეავსეთ მნიშვნელობა ბოლომდე.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'გაზრდა',
  decrement: 'შემცირება',
  clear: 'გასუფთავება',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'შეიყვანეთ სრულად, სულ {0} სიმბოლო',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'ვარსკვლავები: {0} / {1}',
  clear: 'შეფასების გასუფთავება',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'მინიმუმი',
  end: 'მაქსიმუმი',
  thumb: 'მნიშვნელობა {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'აირჩიეთ ან ჩააგდეთ ფაილები',
  uploadAll: 'ატვირთვა',
  clearAll: 'გასუფთავება',
  removeFile: 'მოცილება: {0}',
  cancelFile: 'გაუქმება: {0}',
  retryFile: 'ხელახლა ცდა: {0}',
  filesAdded: 'დაემატა {0} ფაილი',
  preparing: 'მუშავდება',
  queued: 'მზადაა',
  uploading: 'იტვირთება',
  uploaded: 'ატვირთულია',
  error: 'ატვირთვა ვერ მოხერხდა',
  canceled: 'გაუქმებულია',
  type: 'ფაილის ეს ტიპი დაუშვებელია',
  tooSmall: 'მინიმალური ზომაა {0}',
  tooLarge: 'მაქსიმალური ზომაა {0}',
  tooMany: 'დასაშვებია მაქსიმუმ {0} ფაილი',
  upload: 'ატვირთვა ვერ მოხერხდა',
  remove: 'მოცილება ვერ მოხერხდა',
  previewFile: 'გადახედვა: {0}',
  downloadFile: 'ჩამოტვირთვა: {0}',
  rejected: 'ფაილი უარყოფილია',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'ხელმოწერა, ცარიელია',
  signed: 'ხელმოწერა, ხელმოწერილია',
  typeMode: 'აკრიფეთ თქვენი სახელი',
  typeLabel: 'სახელი',
  clear: 'გასუფთავება',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'ფერი',
  dialog: 'ფერის არჩევა',
  area: 'გაჯერებულობა და სიკაშკაშე',
  colors: 'ფერები',
  recentColors: 'ბოლოს გამოყენებული ფერები',
  noColor: 'ფერის გარეშე',
  apply: 'გამოყენება',
  cancel: 'გაუქმება',
  current: 'მიმდინარე',
  previous: 'წინა',
  clear: 'გასუფთავება',
  hex: 'Hex',
  switchToSwatches: 'ფერის ნიმუშების ჩვენება',
  switchToArea: 'ფერის არეს ჩვენება',
  saturation: 'გაჯერებულობა',
  brightness: 'სიკაშკაშე',
  hue: 'ფერის ტონი',
  alpha: 'ალფა',
  format: 'ფერის ფორმატი',
  solid: 'ერთფეროვანი',
  gradient: 'გრადიენტი',
  stop: 'ფერის წერტილი {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'ფერი',
  saturation: 'გაჯერებულობა',
  brightness: 'სიკაშკაშე',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'ფერის ტონი',
  alpha: 'ალფა',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'გასუფთავება',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'ფერის გარეშე',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'ფერები',
  noColor: 'ფერის გარეშე',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'მეტყველების ტექსტად გარდაქმნა',
  start: 'მოსმენის დაწყება',
  stop: 'მოსმენის შეწყვეტა',
  unsupported: 'ამ ბრაუზერში მეტყველების ამოცნობა არ არის მხარდაჭერილი',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'გაგზავნა',
});
