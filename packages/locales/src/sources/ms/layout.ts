// ms text of the @salmonui/layout families (see ../ms.ts).

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Salin',
  copied: 'Disalin',
  expand: 'Kembangkan',
  collapse: 'Runtuhkan',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Tiada data',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Ubah saiz',
  collapsePane: 'Runtuhkan',
  expandPane: 'Kembangkan',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panel',
  instructions: 'Tekan Enter atau Space untuk mengangkat panel. Kekunci anak panah mengalihkannya, Shift bersama kekunci anak panah mengubah saiznya, Enter atau Space melepaskannya, Escape membatalkan.',
  grabbed: '{label} diangkat di baris {row}, lajur {column}.',
  moved: '{label} dialihkan ke baris {row}, lajur {column}.',
  resized: 'Saiz {label} diubah kepada {width} × {height}.',
  dropped: '{label} dilepaskan di baris {row}, lajur {column}.',
  cancelled: '{label} kembali ke baris {row}, lajur {column}.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Pratonton',
  close: 'Tutup',
  previous: 'Sebelumnya',
  next: 'Seterusnya',
  zoomIn: 'Zum masuk',
  zoomOut: 'Zum keluar',
  rotateLeft: 'Putar ke kiri',
  rotateRight: 'Putar ke kanan',
  flipHorizontal: 'Balikkan secara mendatar',
  flipVertical: 'Balikkan secara menegak',
  reset: 'Tetapkan semula',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Berjaya',
  error: 'Ralat',
  info: 'Maklumat',
  warning: 'Amaran',
  notFound: 'Halaman tidak ditemui',
  forbidden: 'Akses dinafikan',
  serverError: 'Ralat pelayan',
});
