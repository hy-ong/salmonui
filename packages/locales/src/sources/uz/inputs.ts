// Uzbek (Latin) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read. */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'qizil'],
  [45, 'apelsinrang'],
  [70, 'sariq'],
  [100, 'sargʻish yashil'],
  [155, 'yashil'],
  [190, 'zangori'],
  [250, 'koʻk'],
  [285, 'binafsha'],
  [330, 'qirmizi'],
  [345, 'pushti'],
  [361, 'qizil'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'qizil';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'shaffof';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'juda toʻq ' : l < 38 ? 'toʻq ' : l > 85 ? 'juda och ' : l > 65 ? 'och ' : '';
  let name: string;
  if (l < 6) name = 'qora';
  else if (l > 97) name = 'oq';
  else if (s < 10) name = `${lightness}kulrang`;
  else {
    const hue = hueName(color.hue);
    // Hue ranges below 45 and from 345 are orange and red.
    const brown = (color.hue < 45 || color.hue >= 345) && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'kulrangtus ' : s > 85 ? 'yorqin ' : ''}${brown ? 'jigarrang' : hue}`;
  }
  return color.alpha < 1 ? `${name}, shaffof emaslik ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Tozalash',
  showPassword: 'Parolni ko‘rsatish',
  search: 'Qidirish',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Tozalash',
  incomplete: 'Qiymatni oxirigacha kiriting.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Oshirish',
  decrement: 'Kamaytirish',
  clear: 'Tozalash',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Barcha {0} ta belgini kiriting',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{0} / {1} yulduz',
  clear: 'Bahoni tozalash',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimum',
  end: 'Maksimum',
  thumb: '{0}-qiymat',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Fayllarni tanlang yoki shu yerga tashlang',
  uploadAll: 'Yuklash',
  clearAll: 'Tozalash',
  removeFile: 'Olib tashlash: {0}',
  cancelFile: 'Bekor qilish: {0}',
  retryFile: 'Qayta urinish: {0}',
  filesAdded: '{0} ta fayl qoʻshildi',
  preparing: 'Qayta ishlanmoqda',
  queued: 'Tayyor',
  uploading: 'Yuklanmoqda',
  uploaded: 'Yuklandi',
  error: 'Yuklab boʻlmadi',
  canceled: 'Bekor qilindi',
  type: 'Bu turdagi faylga ruxsat berilmagan',
  tooSmall: 'Eng kichik hajm: {0}',
  tooLarge: 'Eng katta hajm: {0}',
  tooMany: 'Fayllar soni chegarasi: {0}',
  upload: 'Yuklab boʻlmadi',
  remove: 'Olib tashlab boʻlmadi',
  previewFile: 'Oldindan koʻrish: {0}',
  downloadFile: 'Yuklab olish: {0}',
  rejected: 'Fayl rad etildi',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Imzo, boʻsh',
  signed: 'Imzo, imzolangan',
  typeMode: 'Ismingizni yozing',
  typeLabel: 'Ism',
  clear: 'Tozalash',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Rang',
  dialog: 'Rang tanlash',
  area: 'Toʻyinganlik va yorqinlik',
  colors: 'Ranglar',
  recentColors: 'Soʻnggi ranglar',
  noColor: 'Rangsiz',
  apply: 'Qoʻllash',
  cancel: 'Bekor qilish',
  current: 'Joriy',
  previous: 'Oldingi',
  clear: 'Tozalash',
  hex: 'HEX',
  switchToSwatches: 'Rang namunalarini koʻrsatish',
  switchToArea: 'Rang maydonini koʻrsatish',
  saturation: 'Toʻyinganlik',
  brightness: 'Yorqinlik',
  hue: 'Rang tusi',
  alpha: 'Alfa',
  format: 'Rang formati',
  solid: 'Bir rangli',
  gradient: 'Gradiyent',
  stop: '{0}-rang nuqtasi',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Rang',
  saturation: 'Toʻyinganlik',
  brightness: 'Yorqinlik',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Rang tusi',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Tozalash',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Rangsiz',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Ranglar',
  noColor: 'Rangsiz',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Nutqni matnga aylantirish',
  start: 'Tinglashni boshlash',
  stop: 'Tinglashni toʻxtatish',
  unsupported: 'Bu brauzerda nutqni aniqlash qoʻllab-quvvatlanmaydi',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Yuborish',
});
