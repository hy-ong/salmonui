// Sundanese text of the @salmonui/inputs families.

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description, in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'beureum'],
  [45, 'oranyeu'],
  [70, 'konéng'],
  [100, 'héjo konéng'],
  [155, 'héjo'],
  [190, 'sian'],
  [250, 'biru'],
  [285, 'ungu'],
  [330, 'magénta'],
  [345, 'kayas'],
  [361, 'beureum'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'beureum';

/** The modifiers follow the color: "beureum ngejréng kolot" (dark vibrant red). */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'bening';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'kolot pisan' : l < 38 ? 'kolot' : l > 85 ? 'ngora pisan' : l > 65 ? 'ngora' : '';
  let name: string;
  if (l < 6) name = 'hideung';
  else if (l > 97) name = 'bodas';
  else if (s < 10) name = ['kulawu', lightness].filter(Boolean).join(' ');
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'oranyeu' || hue === 'beureum') && l < 38 && s < 85;
    const tone = s < 35 ? 'semu kulawu' : s > 85 ? 'ngejréng' : '';
    name = [brown ? 'coklat' : hue, tone, lightness].filter(Boolean).join(' ');
  }
  return color.alpha < 1 ? `${name}, opasitas ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Kosongkeun',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Kosongkeun',
  incomplete: 'Lengkepan nilaina.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Tambahan',
  decrement: 'Kurangan',
  clear: 'Kosongkeun',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Asupkeun kabéh {0} karakter',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{0} tina {1} béntang',
  clear: 'Kosongkeun peunteun',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimum',
  end: 'Maksimum',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Pilih atawa leupaskeun file di dieu',
  uploadAll: 'Unggah',
  clearAll: 'Kosongkeun',
  removeFile: 'Piceun {0}',
  cancelFile: 'Bolaykeun {0}',
  retryFile: 'Coba deui {0}',
  filesAdded: '{0} file ditambahkeun',
  queued: 'Siap',
  uploading: 'Ngunggah',
  uploaded: 'Diunggah',
  error: 'Gagal ngunggah',
  canceled: 'Dibolaykeun',
  type: 'Jenis file teu diidinan',
  tooSmall: 'Leuwih leutik ti {0}',
  tooLarge: 'Leuwih gedé ti {0}',
  tooMany: 'Leuwih ti {0} file',
  upload: 'Gagal ngunggah',
  remove: 'Gagal miceun',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Tanda tangan, kosong',
  signed: 'Tanda tangan, geus ditandatanganan',
  typeMode: 'Ketik ngaran anjeun',
  typeLabel: 'Ngaran',
  clear: 'Kosongkeun',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Warna',
  dialog: 'Pamilih warna',
  area: 'Saturasi jeung kacaangan',
  colors: 'Warna',
  recentColors: 'Warna panganyarna',
  noColor: 'Euweuh warna',
  apply: 'Larapkeun',
  cancel: 'Bolaykeun',
  current: 'Ayeuna',
  previous: 'Saméméhna',
  clear: 'Kosongkeun',
  hex: 'Héks',
  switchToSwatches: 'Pintonkeun conto warna',
  switchToArea: 'Pintonkeun wewengkon warna',
  saturation: 'Saturasi',
  brightness: 'Kacaangan',
  hue: 'Rona',
  alpha: 'Alfa',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Warna',
  saturation: 'Saturasi',
  brightness: 'Kacaangan',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Rona',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Kosongkeun',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Euweuh warna',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Warna',
  noColor: 'Euweuh warna',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Ucapan jadi téks',
  start: 'Mimiti ngadéngékeun',
  stop: 'Eureun ngadéngékeun',
  unsupported: 'Pangenal ucapan teu dirojong dina panyungsi ieu',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Kirim',
});
