// ms text of the @salmonui/inputs families (see ../ms.ts). The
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
  [15, 'merah'],
  [45, 'jingga'],
  [70, 'kuning'],
  [100, 'hijau kekuningan'],
  [155, 'hijau'],
  [190, 'sian'],
  [250, 'biru'],
  [285, 'ungu'],
  [330, 'magenta'],
  [345, 'merah jambu'],
  [361, 'merah'],
];

/** The hue's name for the hue slider's `aria-valuetext` ("hijau"). Not exported, like `colorName`. */
const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'merah';

/**
 * The Malay description of a color for `aria-valuetext` and swatch names
 * ("hijau tua garang", "kelabu muda", "lut sinar"). Not exported: every named export of this
 * file is a catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'lut sinar';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'sangat tua' : l < 38 ? 'tua' : l > 85 ? 'sangat muda' : l > 65 ? 'muda' : '';
  let name: string;
  if (l < 6) name = 'hitam';
  else if (l > 97) name = 'putih';
  else if (s < 10) name = ['kelabu', lightness].filter(Boolean).join(' ');
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'jingga' || hue === 'merah') && l < 38 && s < 85;
    const tone = s < 35 ? 'kekelabuan' : s > 85 ? 'garang' : '';
    name = [brown ? 'perang' : hue, lightness, tone].filter(Boolean).join(' ');
  }
  return color.alpha < 1 ? `${name}, kelegapan ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Kosongkan',
  showPassword: 'Tunjukkan kata laluan',
  search: 'Cari',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Kosongkan',
  incomplete: 'Lengkapkan nilai ini.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Tambah',
  decrement: 'Kurangkan',
  clear: 'Kosongkan',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Masukkan kesemua {0} aksara',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{0} daripada {1} bintang',
  clear: 'Kosongkan penilaian',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimum',
  end: 'Maksimum',
  thumb: 'Nilai {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Semak imbas atau lepaskan fail',
  uploadAll: 'Muat naik',
  clearAll: 'Kosongkan',
  removeFile: 'Alih keluar {0}',
  cancelFile: 'Batalkan {0}',
  retryFile: 'Cuba semula {0}',
  filesAdded: '{0} fail ditambah',
  preparing: 'Sedang diproses',
  queued: 'Sedia',
  uploading: 'Memuat naik',
  uploaded: 'Dimuat naik',
  error: 'Gagal dimuat naik',
  canceled: 'Dibatalkan',
  type: 'Jenis fail tidak dibenarkan',
  tooSmall: 'Lebih kecil daripada {0}',
  tooLarge: 'Lebih besar daripada {0}',
  tooMany: 'Lebih daripada {0} fail',
  upload: 'Gagal dimuat naik',
  remove: 'Gagal dialih keluar',
  previewFile: 'Pratonton {0}',
  downloadFile: 'Muat turun {0}',
  rejected: 'Fail ditolak',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Tandatangan, kosong',
  signed: 'Tandatangan, telah ditandatangani',
  typeMode: 'Taip nama anda',
  typeLabel: 'Nama',
  clear: 'Kosongkan',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Warna',
  dialog: 'Pemilih warna',
  area: 'Ketepuan dan kecerahan',
  colors: 'Warna',
  recentColors: 'Warna terkini',
  noColor: 'Tiada warna',
  apply: 'Gunakan',
  cancel: 'Batal',
  current: 'Semasa',
  previous: 'Sebelumnya',
  clear: 'Kosongkan',
  hex: 'Hex',
  switchToSwatches: 'Tunjukkan sampel warna',
  switchToArea: 'Tunjukkan kawasan warna',
  saturation: 'Ketepuan',
  brightness: 'Kecerahan',
  hue: 'Rona',
  alpha: 'Kelegapan',
  format: 'Format warna',
  solid: 'Warna padu',
  gradient: 'Kecerunan',
  stop: 'Hentian warna {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Warna',
  saturation: 'Ketepuan',
  brightness: 'Kecerahan',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Rona',
  alpha: 'Kelegapan',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Kosongkan',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Tiada warna',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Warna',
  noColor: 'Tiada warna',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Pertuturan kepada teks',
  start: 'Mula mendengar',
  stop: 'Berhenti mendengar',
  unsupported: 'Pelayar ini tidak menyokong pengecaman pertuturan',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Hantar',
});
