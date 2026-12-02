// Chechen text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

const EDGES: Readonly<Record<string, string>> = {
  top: 'лакхахь',
  bottom: 'лахахь',
  start: 'юьххьехь',
  end: 'чаккхенехь',
  topStart: 'лакхахь, юьххьехь',
  topEnd: 'лакхахь, чаккхенехь',
  bottomStart: 'лахахь, юьххьехь',
  bottomEnd: 'лахахь, чаккхенехь',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'ХӀара аре юза еза.',
  validationMin: 'МаьӀна {0} я цул доккха хила деза.',
  validationMax: 'МаьӀна {0} я цул жима хила деза.',
  validationRange: 'МаьӀна {0} а, {1} а юкъахь хила деза.',
  validationMinLength: { one: 'Лаххара а {0} символ язде.', other: 'Лаххара а {0} символ язде.' },
  validationMaxLength: { one: 'Уггаре а дукха {0} символ язде.', other: 'Уггаре а дукха {0} символ язде.' },
  validationRangeLength: { one: 'Символийн дукхалла {0} а, {1} а юкъахь хила еза.', other: 'Символийн дукхалла {0} а, {1} а юкъахь хила еза.' },
  validationNumber: 'Нийса терахь язде.',
  validationDigits: 'Цифраш бен ма язъе.',
  validationEmail: 'Электронан почтан нийса адрес язде.',
  validationUrl: 'Нийса URL язде.',
  validationDate: 'Нийса терахь (дата) язде.',
  validationDateIso: 'Нийса терахь (дата) язде (ISO).',
  validationCreditcard: 'Кредитан кехатан нийса номер язде.',
  validationTel: 'Телефонан нийса номер язде.',
  validationPattern: 'Нийса маьӀна язде.',
  validationValidate: 'Нийса маьӀна язде.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'ДӀакъовла',
  moved: (position: { readonly x: number; readonly y: number }): string => `Меттиг хийцина: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Барам хийцина: ${size.width} × ${size.height}`,
  resize: 'Барам хийца',
  resizeEdge: (edge: string): string => `Барам хийца (${EDGES[edge] ?? edge})`,
});
