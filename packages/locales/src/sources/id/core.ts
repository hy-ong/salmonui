// id text of the @salmonui/core families (see ../id.ts): the shared
// form field validation messages and the dialog core (Dialog, AlertDialog,
// Drawer).

import type { LocalePack } from '../../locale-pack.js';

/** Validation messages of every form field; `{0}` / `{1}` are the rule arguments. */
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Bidang ini wajib diisi.',
  validationMin: 'Masukkan nilai yang lebih besar dari atau sama dengan {0}.',
  validationMax: 'Masukkan nilai yang kurang dari atau sama dengan {0}.',
  validationRange: 'Masukkan nilai antara {0} dan {1}.',
  validationMinLength: 'Masukkan minimal {0} karakter.',
  validationMaxLength: 'Masukkan maksimal {0} karakter.',
  validationRangeLength: 'Masukkan nilai sepanjang {0} hingga {1} karakter.',
  validationNumber: 'Masukkan angka yang valid.',
  validationDigits: 'Masukkan digit saja.',
  validationEmail: 'Masukkan alamat email yang valid.',
  validationUrl: 'Masukkan URL yang valid.',
  validationDate: 'Masukkan tanggal yang valid.',
  validationDateIso: 'Masukkan tanggal yang valid (format ISO).',
  validationCreditcard: 'Masukkan nomor kartu kredit yang valid.',
  validationTel: 'Masukkan nomor telepon yang valid.',
  validationPattern: 'Masukkan nilai yang benar.',
  validationValidate: 'Masukkan nilai yang benar.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Tutup',
  moved: (position: { readonly x: number; readonly y: number }): string => `Dipindahkan ke ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Ukuran diubah menjadi ${size.width} × ${size.height}`,
  resize: 'Ubah ukuran',
  // Logical edges named for left-to-right text (`start` is the left edge).
  resizeEdge: (edge: string): string => `Ubah ukuran (${EDGES[edge] ?? edge})`,
});

const EDGES: Readonly<Record<string, string>> = { top: 'tepi atas', bottom: 'tepi bawah', start: 'tepi kiri', end: 'tepi kanan', topStart: 'sudut kiri atas', topEnd: 'sudut kanan atas', bottomStart: 'sudut kiri bawah', bottomEnd: 'sudut kanan bawah' };
