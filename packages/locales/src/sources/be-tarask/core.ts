// Belarusian (Taraškievica) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Гэтае поле абавязковае.',
  validationMin: 'Увядзіце значэньне, ня меншае за {0}.',
  validationMax: 'Увядзіце значэньне, ня большае за {0}.',
  validationRange: 'Увядзіце значэньне ад {0} да {1}.',
  validationMinLength: {
    one: 'Увядзіце ня менш за {0} сымбаль.',
    few: 'Увядзіце ня менш за {0} сымбалі.',
    many: 'Увядзіце ня менш за {0} сымбаляў.',
    other: 'Увядзіце ня менш за {0} сымбаля.',
  },
  validationMaxLength: {
    one: 'Увядзіце ня больш за {0} сымбаль.',
    few: 'Увядзіце ня больш за {0} сымбалі.',
    many: 'Увядзіце ня больш за {0} сымбаляў.',
    other: 'Увядзіце ня больш за {0} сымбаля.',
  },
  validationRangeLength: {
    one: 'Увядзіце ад {0} да {1} сымбаля.',
    few: 'Увядзіце ад {0} да {1} сымбаляў.',
    many: 'Увядзіце ад {0} да {1} сымбаляў.',
    other: 'Увядзіце ад {0} да {1} сымбаля.',
  },
  validationNumber: 'Увядзіце слушны лік.',
  validationDigits: 'Уводзьце толькі лічбы.',
  validationEmail: 'Увядзіце слушны адрас электроннай пошты.',
  validationUrl: 'Увядзіце слушны URL-адрас.',
  validationDate: 'Увядзіце слушную дату.',
  validationDateIso: 'Увядзіце слушную дату (ISO).',
  validationCreditcard: 'Увядзіце слушны нумар крэдытнай карткі.',
  validationTel: 'Увядзіце слушны нумар тэлефону.',
  validationPattern: 'Увядзіце слушнае значэньне.',
  validationValidate: 'Увядзіце слушнае значэньне.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'верхні край',
  bottom: 'ніжні край',
  start: 'левы край',
  end: 'правы край',
  topStart: 'верхні левы кут',
  topEnd: 'верхні правы кут',
  bottomStart: 'ніжні левы кут',
  bottomEnd: 'ніжні правы кут',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Закрыць',
  moved: (position: { readonly x: number; readonly y: number }): string => `Новае становішча: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Новы памер: ${size.width} × ${size.height}`,
  resize: 'Зьмяніць памер',
  resizeEdge: (edge: string): string => `Зьмяніць памер (${EDGES[edge] ?? edge})`,
});
