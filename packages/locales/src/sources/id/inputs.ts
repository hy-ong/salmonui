// id text of the @salmonui/inputs families (see ../id.ts). The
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
  [45, 'oranye'],
  [70, 'kuning'],
  [100, 'hijau kekuningan'],
  [155, 'hijau'],
  [190, 'sian'],
  [250, 'biru'],
  [285, 'ungu'],
  [330, 'magenta'],
  [345, 'pink'],
  [361, 'merah'],
];

/** The hue's name for the hue slider's `aria-valuetext` ("hijau"). Not exported, like `colorName`. */
const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'merah';

/**
 * The Indonesian description of a color for `aria-valuetext` and swatch names
 * ("hijau gelap menyala", "abu-abu terang", "transparan"). Not exported: every named export of this
 * file is a catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'transparan';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'sangat gelap' : l < 38 ? 'gelap' : l > 85 ? 'sangat terang' : l > 65 ? 'terang' : '';
  let name: string;
  if (l < 6) name = 'hitam';
  else if (l > 97) name = 'putih';
  else if (s < 10) name = ['abu-abu', lightness].filter(Boolean).join(' ');
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'oranye' || hue === 'merah') && l < 38 && s < 85;
    const tone = s < 35 ? 'keabu-abuan' : s > 85 ? 'menyala' : '';
    name = [brown ? 'cokelat' : hue, lightness, tone].filter(Boolean).join(' ');
  }
  return color.alpha < 1 ? `${name}, opasitas ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Bersihkan',
  showPassword: 'Tampilkan kata sandi',
  search: 'Cari',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Bersihkan',
  incomplete: 'Lengkapi nilai ini.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Tambah',
  decrement: 'Kurangi',
  clear: 'Bersihkan',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Masukkan seluruh {0} karakter',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{0} dari {1} bintang',
  clear: 'Bersihkan penilaian',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimum',
  end: 'Maksimum',
  thumb: 'Nilai {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Telusuri atau letakkan file',
  uploadAll: 'Unggah',
  clearAll: 'Bersihkan',
  removeFile: 'Keluarkan {0}',
  cancelFile: 'Batalkan {0}',
  retryFile: 'Coba lagi {0}',
  filesAdded: '{0} file ditambahkan',
  preparing: 'Sedang diproses',
  queued: 'Siap',
  uploading: 'Mengunggah',
  uploaded: 'Diunggah',
  error: 'Gagal mengunggah',
  canceled: 'Dibatalkan',
  type: 'Jenis file tidak diizinkan',
  tooSmall: 'Lebih kecil dari {0}',
  tooLarge: 'Lebih besar dari {0}',
  tooMany: 'Lebih dari {0} file',
  upload: 'Gagal mengunggah',
  remove: 'Gagal mengeluarkan',
  previewFile: 'Pratinjau {0}',
  downloadFile: 'Unduh {0}',
  rejected: 'File ditolak',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Tanda tangan, kosong',
  signed: 'Tanda tangan, sudah ditandatangani',
  typeMode: 'Ketik nama Anda',
  typeLabel: 'Nama',
  clear: 'Bersihkan',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Warna',
  dialog: 'Pemilih warna',
  area: 'Saturasi dan kecerahan',
  colors: 'Warna',
  recentColors: 'Warna terbaru',
  noColor: 'Tanpa warna',
  apply: 'Terapkan',
  cancel: 'Batal',
  current: 'Saat ini',
  previous: 'Sebelumnya',
  clear: 'Bersihkan',
  hex: 'Hex',
  switchToSwatches: 'Tampilkan contoh warna',
  switchToArea: 'Tampilkan area warna',
  saturation: 'Saturasi',
  brightness: 'Kecerahan',
  hue: 'Rona',
  alpha: 'Opasitas',
  format: 'Format warna',
  solid: 'Solid',
  gradient: 'Gradien',
  stop: 'Titik warna {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Warna',
  saturation: 'Saturasi',
  brightness: 'Kecerahan',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Rona',
  alpha: 'Opasitas',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Bersihkan',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Tanpa warna',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Warna',
  noColor: 'Tanpa warna',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Ucapan ke teks',
  start: 'Mulai mendengarkan',
  stop: 'Berhenti mendengarkan',
  unsupported: 'Browser ini tidak mendukung pengenalan ucapan',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Kirim',
});
