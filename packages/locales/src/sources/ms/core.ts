// ms text of the @salmonui/core families (see ../ms.ts): the shared
// form field validation messages and the dialog core (Dialog, AlertDialog,
// Drawer).

import type { LocalePack } from '../../locale-pack.js';

/** Validation messages of every form field; `{0}` / `{1}` are the rule arguments. */
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Medan ini diperlukan.',
  validationMin: 'Masukkan nilai yang lebih besar daripada atau sama dengan {0}.',
  validationMax: 'Masukkan nilai yang kurang daripada atau sama dengan {0}.',
  validationRange: 'Masukkan nilai antara {0} dengan {1}.',
  validationMinLength: 'Masukkan sekurang-kurangnya {0} aksara.',
  validationMaxLength: 'Masukkan tidak lebih daripada {0} aksara.',
  validationRangeLength: 'Masukkan nilai sepanjang {0} hingga {1} aksara.',
  validationNumber: 'Masukkan nombor yang sah.',
  validationDigits: 'Masukkan digit sahaja.',
  validationEmail: 'Masukkan alamat e-mel yang sah.',
  validationUrl: 'Masukkan URL yang sah.',
  validationDate: 'Masukkan tarikh yang sah.',
  validationDateIso: 'Masukkan tarikh yang sah (format ISO).',
  validationCreditcard: 'Masukkan nombor kad kredit yang sah.',
  validationTel: 'Masukkan nombor telefon yang sah.',
  validationPattern: 'Masukkan nilai yang betul.',
  validationValidate: 'Masukkan nilai yang betul.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Tutup',
  moved: (position: { readonly x: number; readonly y: number }): string => `Dialihkan ke ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Saiz diubah kepada ${size.width} × ${size.height}`,
  resize: 'Ubah saiz',
  // Logical edges named for left-to-right text (`start` is the left edge).
  resizeEdge: (edge: string): string => `Ubah saiz (${EDGES[edge] ?? edge})`,
});

const EDGES: Readonly<Record<string, string>> = { top: 'tepi atas', bottom: 'tepi bawah', start: 'tepi kiri', end: 'tepi kanan', topStart: 'penjuru kiri atas', topEnd: 'penjuru kanan atas', bottomStart: 'penjuru kiri bawah', bottomEnd: 'penjuru kanan bawah' };
