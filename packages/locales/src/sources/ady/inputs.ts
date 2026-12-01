// Adyghe text of the @salmonui/inputs families.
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
  [70, 'гъожь'],
  [100, 'гъожь-уцышъо'],
  [155, 'уцышъо'],
  [190, 'уцышъо-шхъуантӀэ'],
  [250, 'шхъуантӀэ'],
  [285, 'фиолетовэ'],
  [330, 'плъыжь-шхъуантӀэ'],
  [345, 'розовэ'],
  [361, 'плъыжь'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'плъыжь';

// The parts are listed after the hue, separated by commas, so no word agrees with another.
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'къызэпхэплъырэ';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'шӀункӀ дэд' : l < 38 ? 'шӀункӀ' : l > 85 ? 'нэфы дэд' : l > 65 ? 'нэфы' : '';
  let name: string;
  if (l < 6) name = 'шӀуцӀэ';
  else if (l > 97) name = 'фыжь';
  else if (s < 10) name = [`шхъо`, lightness].filter(Boolean).join(', ');
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'оранжевэ' || hue === 'плъыжь') && l < 38 && s < 85;
    const saturation = s < 35 ? 'шхъо зыхэлъ' : s > 85 ? 'лыдырэ' : '';
    name = [brown ? 'коричневэ' : hue, saturation, lightness].filter(Boolean).join(', ');
  }
  return color.alpha < 1 ? `${name}, мыпхырыплъыгъэ ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Гъэкъабз',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Гъэкъабз',
  incomplete: 'Мыхьанэр ухыжь.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Хэгъахъу',
  decrement: 'ХэгъэкӀ',
  clear: 'Гъэкъабз',
});

// A noun keeps its singular form after a number, so the counts need no plural forms.
export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Тамыгъэхэр ({0}) зэкӀэ хэтх',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Жъуагъо {0} / {1}',
  clear: 'Жъуагъохэр гъэкъабз',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Анахь макӀэр',
  end: 'Анахь бэр',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Файлхэр хэх е мыщ къыдэдз',
  uploadAll: 'Хэлъхьэ',
  clearAll: 'Гъэкъабз',
  removeFile: 'Ӏух: {0}',
  cancelFile: 'Щыгъэзый: {0}',
  retryFile: 'Джыри зэ ушэт: {0}',
  filesAdded: 'Файлхэр хагъэхъуагъ: {0}',
  queued: 'Хьазыр',
  uploading: 'Хелъхьэ',
  uploaded: 'Хэлъхьагъ',
  error: 'Хэлъхьан хъугъэп',
  canceled: 'Щагъэзыягъ',
  type: 'Мы файл лъэпкъыр хъущтэп',
  tooSmall: '{0} нахьи нахь цӀыкӀу',
  tooLarge: '{0} нахьи нахь ин',
  tooMany: 'Файл {0} нахьи нахь бэ',
  upload: 'Хэлъхьан хъугъэп',
  remove: 'Ӏухын хъугъэп',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'КӀэтхэжь, нэкӀ',
  signed: 'КӀэтхэжь, кӀатхэжьыгъ',
  typeMode: 'О пцӀэ тхы',
  typeLabel: 'ЦӀэ',
  clear: 'Гъэкъабз',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Шъо',
  dialog: 'Шъо хэхын',
  area: 'Шъом ипытагъэрэ инэфагъэрэ',
  colors: 'Шъохэр',
  recentColors: 'Аужырэ шъохэр',
  noColor: 'Шъо щыӀэп',
  apply: 'Гъэфед',
  cancel: 'Щыгъэзый',
  current: 'Джырэр',
  previous: 'Ыпэрэр',
  clear: 'Гъэкъабз',
  hex: 'HEX',
  switchToSwatches: 'Шъо щысэхэр гъэлъэгъо',
  switchToArea: 'Шъо чӀыпӀэр гъэлъэгъо',
  saturation: 'Шъом ипытагъ',
  brightness: 'Нэфагъ',
  hue: 'Шъо',
  alpha: 'Альфа',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Шъо',
  saturation: 'Шъом ипытагъ',
  brightness: 'Нэфагъ',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Шъо',
  alpha: 'Альфа',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Гъэкъабз',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Шъо щыӀэп',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Шъохэр',
  noColor: 'Шъо щыӀэп',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Макъэр тхыгъэ шӀы',
  start: 'ЕдэӀуныр ублэ',
  stop: 'ЕдэӀуныр гъэуцу',
  unsupported: 'Мы браузерым макъэр къыгурыӀорэп',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'ГъакӀо',
});
