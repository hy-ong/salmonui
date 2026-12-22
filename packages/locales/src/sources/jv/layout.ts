// Javanese (ngoko, Latin script) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Salin',
  copied: 'Wis disalin',
  expand: 'Jembarake',
  collapse: 'Ciutake',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Ora ana data',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Owahi ukuran',
  collapsePane: 'Ciutake',
  expandPane: 'Jembarake',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panel',
  instructions: 'Pencet Enter utawa Spasi kanggo njupuk panel. Tombol panah kanggo mindhah, Shift lan tombol panah kanggo ngowahi ukuran, Enter utawa Spasi kanggo nyulake, Escape kanggo mbatalake.',
  grabbed: '{label} dijupuk saka larik {row}, kolom {column}.',
  moved: '{label} dipindhah menyang larik {row}, kolom {column}.',
  resized: 'Ukurane {label} diowahi dadi {width} × {height}.',
  dropped: '{label} diculake ing larik {row}, kolom {column}.',
  cancelled: '{label} dibalekake menyang larik {row}, kolom {column}.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Pratuduh',
  close: 'Tutup',
  previous: 'Sadurunge',
  next: 'Sabanjure',
  zoomIn: 'Gedhekake',
  zoomOut: 'Cilikake',
  rotateLeft: 'Puter ngiwa',
  rotateRight: 'Puter nengen',
  flipHorizontal: 'Walik horisontal',
  flipVertical: 'Walik vertikal',
  reset: 'Balekake kaya wiwitan',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Kasil',
  error: 'Kasalahan',
  info: 'Informasi',
  warning: 'Pepeling',
  notFound: 'Kaca ora ditemokake',
  forbidden: 'Akses ditolak',
  serverError: 'Kasalahan server',
});
