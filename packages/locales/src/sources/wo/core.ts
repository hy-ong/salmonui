// Wolof text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Bérab bii dafa war a fees.',
  validationMin: 'Dugalal tolluwaay bu tollu ak {0} walla bu ko ëpp.',
  validationMax: 'Dugalal tolluwaay bu tollu ak {0} walla bu ko yées.',
  validationRange: 'Dugalal tolluwaay bu nekk diggante {0} ak {1}.',
  validationMinLength: 'Dugalal lu mu néew-néew {0} araf.',
  validationMaxLength: 'Bul dugal lu ëpp {0} araf.',
  validationRangeLength: 'Dugalal tolluwaay bu am diggante {0} ak {1} araf.',
  validationNumber: 'Dugalal lim bu baax.',
  validationDigits: 'Dugalal siffar rekk.',
  validationEmail: 'Dugalal adrees imeel bu baax.',
  validationUrl: 'Dugalal URL bu baax.',
  validationDate: 'Dugalal bés bu baax.',
  validationDateIso: 'Dugalal bés bu baax (ISO).',
  validationCreditcard: 'Dugalal nimerob kàrtu kredi bu baax.',
  validationTel: 'Dugalal nimerob telefon bu baax.',
  validationPattern: 'Dugalal tolluwaay bu jub.',
  validationValidate: 'Dugalal tolluwaay bu jub.',
});

// The edges and corners a dialog is resized from.
const EDGES: Readonly<Record<string, string>> = {
  top: 'kaw',
  bottom: 'suuf',
  start: 'tàmbali',
  end: 'mujj',
  topStart: 'kaw, tàmbali',
  topEnd: 'kaw, mujj',
  bottomStart: 'suuf, tàmbali',
  bottomEnd: 'suuf, mujj',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Tëj',
  moved: (position: { readonly x: number; readonly y: number }): string => `Toxal nañu ko ci ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Dayo bu bees: ${size.width} × ${size.height}`,
  resize: 'Soppi dayo',
  resizeEdge: (edge: string): string => `Soppi dayo (${EDGES[edge] ?? edge})`,
});
