// Zarma (Zarmaciine) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Doo woo, tilas no ka toonandi.',
  validationMin: 'Ni ma darza hantum kaŋ ga hima {0} wala kaŋ ga bisa a.',
  validationMax: 'Ni ma darza hantum kaŋ ga hima {0} wala kaŋ ga kayna nd’a.',
  validationRange: 'Ni ma darza hantum {0} nda {1} game ra.',
  validationMinLength: 'Harfu kaŋ ga kayna: {0}.',
  validationMaxLength: 'Harfu kaŋ ga beeri: {0}.',
  validationRangeLength: 'Harfu: {0} nda {1} game ra.',
  validationNumber: 'Ni ma lamba hantum kaŋ ga saba.',
  validationDigits: 'Ni ma lambayaŋ hinne hantum.',
  validationEmail: 'Ni ma e-mail adrees hantum kaŋ ga saba.',
  validationUrl: 'Ni ma URL hantum kaŋ ga saba.',
  validationDate: 'Ni ma zaari hantum kaŋ ga saba.',
  validationDateIso: 'Ni ma zaari hantum kaŋ ga saba (ISO).',
  validationCreditcard: 'Ni ma banki karti lamba hantum kaŋ ga saba.',
  validationTel: 'Ni ma telefon lamba hantum kaŋ ga saba.',
  validationPattern: 'Ni ma darza hantum kaŋ ga saba.',
  validationValidate: 'Ni ma darza hantum kaŋ ga saba.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'beene me',
  bottom: 'ganda me',
  start: 'kambe wow me',
  end: 'kambe ŋwaari me',
  topStart: 'beene kambe wow kuray',
  topEnd: 'beene kambe ŋwaari kuray',
  bottomStart: 'ganda kambe wow kuray',
  bottomEnd: 'ganda kambe ŋwaari kuray',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Daabu',
  moved: (position: { readonly x: number; readonly y: number }): string => `Nangu taji: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Beeray taji: ${size.width} × ${size.height}`,
  resize: 'Beeray barmay',
  resizeEdge: (edge: string): string => `Beeray barmay (${EDGES[edge] ?? edge})`,
});
