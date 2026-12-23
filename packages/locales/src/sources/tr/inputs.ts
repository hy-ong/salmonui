// tr text of the @salmonui/inputs families (see ../tr.ts). The
// `validation*` keys of every field are the `validation` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so core needs no inputs types). */
export interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description in @salmonui/inputs (color.ts), in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'kırmızı'],
  [45, 'turuncu'],
  [70, 'sarı'],
  [100, 'sarımsı yeşil'],
  [155, 'yeşil'],
  [190, 'camgöbeği'],
  [250, 'mavi'],
  [285, 'mor'],
  [330, 'macenta'],
  [345, 'pembe'],
  [361, 'kırmızı'],
];

/** The hue's name for the hue slider's `aria-valuetext`. Not exported, like `colorName`. */
const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'kırmızı';

/**
 * A Turkish description of a color for `aria-valuetext` and swatch names
 * ("koyu canlı yeşil"). Not exported: every named export of this file is a
 * catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'saydam';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'çok koyu ' : l < 38 ? 'koyu ' : l > 85 ? 'çok açık ' : l > 65 ? 'açık ' : '';
  let name: string;
  if (l < 6) name = 'siyah';
  else if (l > 97) name = 'beyaz';
  else if (s < 10) name = `${lightness}gri`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'turuncu' || hue === 'kırmızı') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'grimsi ' : s > 85 ? 'canlı ' : ''}${brown ? 'kahverengi' : hue}`;
  }
  return color.alpha < 1 ? `${name}, opaklık %${Math.round(color.alpha * 100)}` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Temizle',
  showPassword: 'Şifreyi göster',
  search: 'Ara',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Temizle',
  incomplete: 'Lütfen değeri tamamlayın.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Artır',
  decrement: 'Azalt',
  clear: 'Temizle',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: '{0} karakterin tümünü girin',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{0} / {1} yıldız',
  clear: 'Puanı temizle',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'En düşük',
  end: 'En yüksek',
  thumb: '{0}. değer',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Dosyalara göz atın veya dosyaları buraya bırakın',
  uploadAll: 'Yükle',
  clearAll: 'Temizle',
  removeFile: 'Kaldır: {0}',
  cancelFile: 'İptal et: {0}',
  retryFile: 'Yeniden dene: {0}',
  filesAdded: '{0} dosya eklendi',
  preparing: 'İşleniyor',
  queued: 'Hazır',
  uploading: 'Yükleniyor',
  uploaded: 'Yüklendi',
  error: 'Yüklenemedi',
  canceled: 'İptal edildi',
  type: 'Dosya türüne izin verilmiyor',
  tooSmall: 'Dosya boyutu alt sınırın altında: {0}',
  tooLarge: 'Dosya boyutu üst sınırı aşıyor: {0}',
  tooMany: 'Dosya sayısı sınırı aşıyor: {0}',
  upload: 'Yüklenemedi',
  remove: 'Kaldırılamadı',
  previewFile: 'Önizle: {0}',
  downloadFile: 'İndir: {0}',
  rejected: 'Dosya reddedildi',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'İmza, boş',
  signed: 'İmza, imzalandı',
  typeMode: 'Adınızı yazın',
  typeLabel: 'Ad',
  clear: 'Temizle',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Renk',
  dialog: 'Renk seçici',
  area: 'Doygunluk ve parlaklık',
  colors: 'Renkler',
  recentColors: 'Son kullanılan renkler',
  noColor: 'Renk yok',
  apply: 'Uygula',
  cancel: 'İptal',
  current: 'Geçerli',
  previous: 'Önceki',
  clear: 'Temizle',
  hex: 'Hex',
  switchToSwatches: 'Renk örneklerini göster',
  switchToArea: 'Renk alanını göster',
  saturation: 'Doygunluk',
  brightness: 'Parlaklık',
  hue: 'Ton',
  alpha: 'Opaklık',
  format: 'Renk biçimi',
  solid: 'Düz renk',
  gradient: 'Gradyan',
  stop: '{0}. renk durağı',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Renk',
  saturation: 'Doygunluk',
  brightness: 'Parlaklık',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Ton',
  alpha: 'Opaklık',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Temizle',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Renk yok',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Renkler',
  noColor: 'Renk yok',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Konuşmayı metne dönüştürme',
  start: 'Dinlemeyi başlat',
  stop: 'Dinlemeyi durdur',
  unsupported: 'Konuşma tanıma bu tarayıcıda kullanılamıyor',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Gönder',
});
