// Azerbaijani (Latin script) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read. */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'qırmızı'],
  [45, 'narıncı'],
  [70, 'sarı'],
  [100, 'sarı-yaşıl'],
  [155, 'yaşıl'],
  [190, 'firuzəyi'],
  [250, 'mavi'],
  [285, 'bənövşəyi'],
  [330, 'fuksiya'],
  [345, 'çəhrayı'],
  [361, 'qırmızı'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'qırmızı';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'şəffaf';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'çox tünd ' : l < 38 ? 'tünd ' : l > 85 ? 'çox açıq ' : l > 65 ? 'açıq ' : '';
  let name: string;
  if (l < 6) name = 'qara';
  else if (l > 97) name = 'ağ';
  else if (s < 10) name = `${lightness}boz`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'narıncı' || hue === 'qırmızı') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'bozumtul ' : s > 85 ? 'parlaq ' : ''}${brown ? 'qəhvəyi' : hue}`;
  }
  return color.alpha < 1 ? `${name}, qeyri-şəffaflıq ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Təmizlə',
  showPassword: 'Parolu göstər',
  search: 'Axtar',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Təmizlə',
  incomplete: 'Dəyəri tam daxil edin.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Artır',
  decrement: 'Azalt',
  clear: 'Təmizlə',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Bütün simvolları daxil edin (cəmi {0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{1} ulduzdan {0} ulduz',
  clear: 'Qiyməti sil',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimum',
  end: 'Maksimum',
  thumb: 'Dəyər {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Fayl seçin və ya bura sürükləyin',
  uploadAll: 'Yüklə',
  clearAll: 'Təmizlə',
  removeFile: 'Sil: {0}',
  cancelFile: 'Ləğv et: {0}',
  retryFile: 'Yenidən cəhd et: {0}',
  filesAdded: '{0} fayl əlavə edildi',
  preparing: 'Emal olunur',
  queued: 'Hazırdır',
  uploading: 'Yüklənir',
  uploaded: 'Yükləndi',
  error: 'Yükləmək mümkün olmadı',
  canceled: 'Ləğv edildi',
  type: 'Bu fayl növünə icazə verilmir',
  tooSmall: 'Fayl çox kiçikdir (minimum {0})',
  tooLarge: 'Fayl çox böyükdür (maksimum {0})',
  tooMany: 'Fayl sayı çoxdur (maksimum {0})',
  upload: 'Yükləmək mümkün olmadı',
  remove: 'Silmək mümkün olmadı',
  previewFile: 'Önbaxış: {0}',
  downloadFile: 'Endir: {0}',
  rejected: 'Fayl rədd edildi',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'İmza, boş',
  signed: 'İmza, imzalanıb',
  typeMode: 'Adınızı yazın',
  typeLabel: 'Ad',
  clear: 'Təmizlə',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Rəng',
  dialog: 'Rəng seçici',
  area: 'Doyğunluq və parlaqlıq',
  colors: 'Rənglər',
  recentColors: 'Son istifadə olunan rənglər',
  noColor: 'Rəngsiz',
  apply: 'Tətbiq et',
  cancel: 'Ləğv et',
  current: 'Cari',
  previous: 'Əvvəlki',
  clear: 'Təmizlə',
  hex: 'Hex',
  switchToSwatches: 'Rəng nümunələrini göstər',
  switchToArea: 'Rəng sahəsini göstər',
  saturation: 'Doyğunluq',
  brightness: 'Parlaqlıq',
  hue: 'Rəng tonu',
  alpha: 'Alfa',
  format: 'Rəng formatı',
  solid: 'Düz rəng',
  gradient: 'Qradiyent',
  stop: 'Rəng dayanacağı {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Rəng',
  saturation: 'Doyğunluq',
  brightness: 'Parlaqlıq',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Rəng tonu',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Təmizlə',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Rəngsiz',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Rənglər',
  noColor: 'Rəngsiz',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Nitqi mətnə çevirmə',
  start: 'Dinləməyə başla',
  stop: 'Dinləməni dayandır',
  unsupported: 'Bu brauzer nitqin tanınmasını dəstəkləmir',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Göndər',
});
