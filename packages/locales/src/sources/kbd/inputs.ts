// Kabardian text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'плъыжь'],
  [45, 'оранжевэ'],
  [70, 'гъуэжь'],
  [100, 'гъуэжь-удзыфэ'],
  [155, 'удзыфэ'],
  [190, 'удзыфэ-щхъуантӀэ'],
  [250, 'щхъуантӀэ'],
  [285, 'фиолетовэ'],
  [330, 'плъыжь-щхъуантӀэ'],
  [345, 'розовэ'],
  [361, 'плъыжь'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'плъыжь';

// The parts are listed after the hue, separated by commas, so no word agrees with another.
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'къызэпхыплъ';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'кӀыфӀ дыдэ' : l < 38 ? 'кӀыфӀ' : l > 85 ? 'нэху дыдэ' : l > 65 ? 'нэху' : '';
  let name: string;
  if (l < 6) name = 'фӀыцӀэ';
  else if (l > 97) name = 'хужь';
  else if (s < 10) name = ['щхъуэ', lightness].filter(Boolean).join(', ');
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'оранжевэ' || hue === 'плъыжь') && l < 38 && s < 85;
    const saturation = s < 35 ? 'щхъуэ зыхэлъ' : s > 85 ? 'лыду' : '';
    name = [brown ? 'коричневэ' : hue, saturation, lightness].filter(Boolean).join(', ');
  }
  return color.alpha < 1 ? `${name}, мыпхыплъыныгъэ ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Гъэкъабзэ',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Гъэкъабзэ',
  incomplete: 'Мыхьэнэр иухыж.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Хэгъахъуэ',
  decrement: 'ХэгъэщӀ',
  clear: 'Гъэкъабзэ',
});

// A noun keeps its singular form after a number, so the counts need no plural forms.
export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Дамыгъэхэр ({0}) псори итхэ',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Вагъуэ {0} / {1}',
  clear: 'Вагъуэхэр гъэкъабзэ',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Нэхъ мащӀэр',
  end: 'Нэхъыбэр',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Файлхэр къыхэх е мыбы къыдэдзэ',
  uploadAll: 'Хэлъхьэ',
  clearAll: 'Гъэкъабзэ',
  removeFile: 'ИӀых: {0}',
  cancelFile: 'Щыгъэт: {0}',
  retryFile: 'Аргуэру щӀэдзэж: {0}',
  filesAdded: 'Файлхэр хагъэхъуащ: {0}',
  queued: 'Хьэзырщ',
  uploading: 'Хелъхьэ',
  uploaded: 'Хэлъхьащ',
  error: 'Хэлъхьэн хъуакъым',
  canceled: 'Щагъэтащ',
  type: 'Мы файл лӀэужьыгъуэр хъунукъым',
  tooSmall: '{0} нэхърэ нэхъ цӀыкӀущ',
  tooLarge: '{0} нэхърэ нэхъ иныщ',
  tooMany: 'Файл {0} нэхърэ нэхъыбэщ',
  upload: 'Хэлъхьэн хъуакъым',
  remove: 'ИӀыхын хъуакъым',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'ӀэпэщӀэдз, нэщӀщ',
  signed: 'ӀэпэщӀэдз, щӀадзащ',
  typeMode: 'Уи цӀэр тхы',
  typeLabel: 'ЦӀэ',
  clear: 'Гъэкъабзэ',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Фэ',
  dialog: 'Фэ къыхэхын',
  area: 'Фэм и лъэщагъымрэ нэхугъымрэ',
  colors: 'Фэхэр',
  recentColors: 'Иужьрей фэхэр',
  noColor: 'Фэ щыӀэкъым',
  apply: 'Къэгъэсэбэп',
  cancel: 'Щыгъэт',
  current: 'Иджырер',
  previous: 'Ипэрер',
  clear: 'Гъэкъабзэ',
  hex: 'HEX',
  switchToSwatches: 'Фэ щапхъэхэр гъэлъагъуэ',
  switchToArea: 'Фэ щӀыпӀэр гъэлъагъуэ',
  saturation: 'Фэм и лъэщагъ',
  brightness: 'Нэхугъ',
  hue: 'Фэ',
  alpha: 'Альфа',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Фэ',
  saturation: 'Фэм и лъэщагъ',
  brightness: 'Нэхугъ',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Фэ',
  alpha: 'Альфа',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Гъэкъабзэ',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Фэ щыӀэкъым',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Фэхэр',
  noColor: 'Фэ щыӀэкъым',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Макъыр тхыгъэ щӀы',
  start: 'ЕдэӀуэныр щӀэдзэ',
  stop: 'ЕдэӀуэныр гъэувыӀэ',
  unsupported: 'Мы браузерым макъыр къыгуроӀуэкъым',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'ГъакӀуэ',
});
