// id text of the @salmonui/layout families (see ../id.ts).

import type { LocalePack } from '../../locale-pack.js';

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
