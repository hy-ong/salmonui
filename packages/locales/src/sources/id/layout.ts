// id text of the @salmonui/layout families (see ../id.ts).

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Salin',
  copied: 'Disalin',
  expand: 'Bentangkan',
  collapse: 'Ciutkan',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Tidak ada data',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Ubah ukuran',
  collapsePane: 'Ciutkan',
  expandPane: 'Bentangkan',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panel',
  instructions: 'Tekan Enter atau Spasi untuk mengangkat panel. Tombol panah memindahkannya, Shift dengan tombol panah mengubah ukurannya, Enter atau Spasi meletakkannya, Escape membatalkan.',
  grabbed: '{label} diangkat di baris {row}, kolom {column}.',
  moved: '{label} dipindahkan ke baris {row}, kolom {column}.',
  resized: 'Ukuran {label} diubah menjadi {width} × {height}.',
  dropped: '{label} diletakkan di baris {row}, kolom {column}.',
  cancelled: '{label} kembali ke baris {row}, kolom {column}.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Pratinjau',
  close: 'Tutup',
  previous: 'Sebelumnya',
  next: 'Berikutnya',
  zoomIn: 'Perbesar',
  zoomOut: 'Perkecil',
  rotateLeft: 'Putar ke kiri',
  rotateRight: 'Putar ke kanan',
  flipHorizontal: 'Balik horizontal',
  flipVertical: 'Balik vertikal',
  reset: 'Atur ulang',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Berhasil',
  error: 'Kesalahan',
  info: 'Informasi',
  warning: 'Peringatan',
  notFound: 'Halaman tidak ditemukan',
  forbidden: 'Akses ditolak',
  serverError: 'Kesalahan server',
});
