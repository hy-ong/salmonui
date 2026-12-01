// Konkani (Latin, Romi Konknni) text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'voili deg',
  bottom: 'sokoili deg',
  start: 'davi deg',
  end: 'uzvi deg',
  topStart: 'voilo davo konso',
  topEnd: 'voilo uzvo konso',
  bottomStart: 'sokoilo davo konso',
  bottomEnd: 'sokoilo uzvo konso',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Hem khetr bhorunk zai.',
  validationMin: '{0} vo tache poros chodd mol boroyat.',
  validationMax: '{0} vo tache poros unnem mol boroyat.',
  validationRange: '{0} ani {1} hanche modlem mol boroyat.',
  validationMinLength: { one: 'Unneant unnem {0} okxor boroyat.', other: 'Unneant unnim {0} okxoram boroyat.' },
  validationMaxLength: { one: 'Choddant chodd {0} okxor boroyat.', other: 'Choddant chodd {0} okxoram boroyat.' },
  validationRangeLength: 'Okxoranchi sonkhea {0} ani {1} hanche modim asunk zai.',
  validationNumber: 'Vaidh sonkhea boroyat.',
  validationDigits: 'Fokot ankdde boroyat.',
  validationEmail: 'Vaidh email potto boroyat.',
  validationUrl: 'Vaidh URL boroyat.',
  validationDate: 'Vaidh tarik boroyat.',
  validationDateIso: 'Vaidh tarik (ISO) boroyat.',
  validationCreditcard: 'Vaidh kredit kard nombor boroyat.',
  validationTel: 'Vaidh fon nombor boroyat.',
  validationPattern: 'Yogya mol boroyat.',
  validationValidate: 'Yogya mol boroyat.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Bond korat',
  moved: (position: { readonly x: number; readonly y: number }): string => `Novi suvat: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Novo akar: ${size.width} × ${size.height}`,
  resize: 'Akar bodlat',
  resizeEdge: (edge: string): string => `Akar bodlat (${EDGES[edge] ?? edge})`,
});
