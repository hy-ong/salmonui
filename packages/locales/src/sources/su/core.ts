// Sundanese text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

// The edges and corners a dialog resizes from.
const EDGES: Readonly<Record<string, string>> = {
  top: 'luhur',
  bottom: 'handap',
  start: 'awal',
  end: 'tungtung',
  topStart: 'luhur awal',
  topEnd: 'luhur tungtung',
  bottomStart: 'handap awal',
  bottomEnd: 'handap tungtung',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Widang ieu kudu dieusian.',
  validationMin: 'Asupkeun nilai nu leuwih gedé atawa sarua jeung {0}.',
  validationMax: 'Asupkeun nilai nu leuwih leutik atawa sarua jeung {0}.',
  validationRange: 'Asupkeun nilai antara {0} jeung {1}.',
  validationMinLength: 'Asupkeun sahenteuna {0} karakter.',
  validationMaxLength: 'Asupkeun teu leuwih ti {0} karakter.',
  validationRangeLength: 'Asupkeun nilai nu panjangna antara {0} jeung {1} karakter.',
  validationNumber: 'Asupkeun wilangan nu sah.',
  validationDigits: 'Asupkeun ngan ukur angka.',
  validationEmail: 'Asupkeun alamat surélék nu sah.',
  validationUrl: 'Asupkeun URL nu sah.',
  validationDate: 'Asupkeun tanggal nu sah.',
  validationDateIso: 'Asupkeun tanggal nu sah (ISO).',
  validationCreditcard: 'Asupkeun nomer kartu kiridit nu sah.',
  validationTel: 'Asupkeun nomer telepon nu sah.',
  validationPattern: 'Asupkeun nilai nu bener.',
  validationValidate: 'Asupkeun nilai nu bener.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Tutup',
  moved: (position: { readonly x: number; readonly y: number }): string => `Dipindahkeun ka ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Ukuranana dirobah jadi ${size.width} kali ${size.height}`,
  resize: 'Robah ukuran',
  resizeEdge: (edge: string): string => `Robah ukuran (${EDGES[edge] ?? edge})`,
});
