// Belarusian text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Гэта поле абавязковае.',
  validationMin: 'Увядзіце значэнне, не меншае за {0}.',
  validationMax: 'Увядзіце значэнне, не большае за {0}.',
  validationRange: 'Увядзіце значэнне ад {0} да {1}.',
  validationMinLength: {
    one: 'Увядзіце не менш за {0} сімвал.',
    few: 'Увядзіце не менш за {0} сімвалы.',
    many: 'Увядзіце не менш за {0} сімвалаў.',
    other: 'Увядзіце не менш за {0} сімвала.',
  },
  validationMaxLength: {
    one: 'Увядзіце не больш за {0} сімвал.',
    few: 'Увядзіце не больш за {0} сімвалы.',
    many: 'Увядзіце не больш за {0} сімвалаў.',
    other: 'Увядзіце не больш за {0} сімвала.',
  },
  validationRangeLength: {
    one: 'Увядзіце ад {0} да {1} сімвала.',
    few: 'Увядзіце ад {0} да {1} сімвалаў.',
    many: 'Увядзіце ад {0} да {1} сімвалаў.',
    other: 'Увядзіце ад {0} да {1} сімвала.',
  },
  validationNumber: 'Увядзіце правільны лік.',
  validationDigits: 'Уводзьце толькі лічбы.',
  validationEmail: 'Увядзіце правільны адрас электроннай пошты.',
  validationUrl: 'Увядзіце правільны URL-адрас.',
  validationDate: 'Увядзіце правільную дату.',
  validationDateIso: 'Увядзіце правільную дату (ISO).',
  validationCreditcard: 'Увядзіце правільны нумар крэдытнай карты.',
  validationTel: 'Увядзіце правільны нумар тэлефона.',
  validationPattern: 'Увядзіце правільнае значэнне.',
  validationValidate: 'Увядзіце правільнае значэнне.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'верхні край',
  bottom: 'ніжні край',
  start: 'левы край',
  end: 'правы край',
  topStart: 'верхні левы вугал',
  topEnd: 'верхні правы вугал',
  bottomStart: 'ніжні левы вугал',
  bottomEnd: 'ніжні правы вугал',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Закрыць',
  moved: (position: { readonly x: number; readonly y: number }): string => `Новае становішча: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Новы памер: ${size.width} × ${size.height}`,
  resize: 'Змяніць памер',
  resizeEdge: (edge: string): string => `Змяніць памер (${EDGES[edge] ?? edge})`,
});
