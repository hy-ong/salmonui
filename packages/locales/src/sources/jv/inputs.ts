// Javanese (ngoko, Latin script) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'abang'],
  [45, 'oranye'],
  [70, 'kuning'],
  [100, 'ijo pupus'],
  [155, 'ijo'],
  [190, 'sian'],
  [250, 'biru'],
  [285, 'wungu'],
  [330, 'magenta'],
  [345, 'jambon'],
  [361, 'abang'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'abang';

// The qualifiers follow the color: "abang semu klawu tuwa banget".
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'transparan';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' tuwa banget' : l < 38 ? ' tuwa' : l > 85 ? ' enom banget' : l > 65 ? ' enom' : '';
  let name: string;
  if (l < 6) name = 'ireng';
  else if (l > 97) name = 'putih';
  else if (s < 10) name = `klawu${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'oranye' || hue === 'abang') && l < 38 && s < 85;
    name = `${brown ? 'soklat' : hue}${s < 35 ? ' semu klawu' : s > 85 ? ' mencorong' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, opasitas ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Kothongake',
  showPassword: 'Tampilake sandhi',
  search: 'Golek',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Kothongake',
  incomplete: 'Jangkepi nilai iki.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Undhakake',
  decrement: 'Kurangi',
  clear: 'Kothongake',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Lebokake kabeh {0} karakter',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{0} saka {1} lintang',
  clear: 'Kothongake rating',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimum',
  end: 'Maksimum',
  thumb: 'Nilai {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Pilih utawa culake barkas ing kene',
  uploadAll: 'Unggah',
  clearAll: 'Kothongake',
  removeFile: 'Copot {0}',
  cancelFile: 'Batalake {0}',
  retryFile: 'Coba maneh {0}',
  filesAdded: '{0} barkas ditambahake',
  preparing: 'Lagi diproses',
  queued: 'Siyap',
  uploading: 'Lagi diunggah',
  uploaded: 'Wis diunggah',
  error: 'Gagal ngunggah',
  canceled: 'Dibatalake',
  type: 'Jinis barkas ora diidini',
  tooSmall: 'Luwih cilik saka {0}',
  tooLarge: 'Luwih gedhe saka {0}',
  tooMany: 'Luwih saka {0} barkas',
  upload: 'Gagal ngunggah',
  remove: 'Gagal nyopot',
  previewFile: 'Pratinjau {0}',
  downloadFile: 'Undhuh {0}',
  rejected: 'Barkas ditolak',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Tandha tangan, kothong',
  signed: 'Tandha tangan, wis diisi',
  typeMode: 'Ketik jeneng',
  typeLabel: 'Jeneng',
  clear: 'Kothongake',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Werna',
  dialog: 'Pamilih werna',
  area: 'Saturasi lan padhange',
  colors: 'Dhaptar werna',
  recentColors: 'Werna sing mentas dianggo',
  noColor: 'Tanpa werna',
  apply: 'Trapake',
  cancel: 'Batal',
  current: 'Saiki',
  previous: 'Sadurunge',
  clear: 'Kothongake',
  hex: 'Hex',
  switchToSwatches: 'Tuduhake conto werna',
  switchToArea: 'Tuduhake area werna',
  saturation: 'Saturasi',
  brightness: 'Padhange',
  hue: 'Rona',
  alpha: 'Alfa',
  format: 'Format werna',
  solid: 'Werna padhet',
  gradient: 'Gradasi',
  stop: 'Titik werna {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Werna',
  saturation: 'Saturasi',
  brightness: 'Padhange',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Rona',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Kothongake',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Tanpa werna',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Dhaptar werna',
  noColor: 'Tanpa werna',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Swara dadi teks',
  start: 'Wiwiti ngrungokake',
  stop: 'Mandheg ngrungokake',
  unsupported: 'Pangenalan swara ora didhukung ing browser iki',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Kirim',
});
