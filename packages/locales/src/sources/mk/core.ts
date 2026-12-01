// Macedonian text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Ова поле е задолжително.',
  validationMin: 'Внесете вредност поголема или еднаква на {0}.',
  validationMax: 'Внесете вредност помала или еднаква на {0}.',
  validationRange: 'Внесете вредност меѓу {0} и {1}.',
  validationMinLength: { one: 'Внесете најмалку {0} знак.', other: 'Внесете најмалку {0} знаци.' },
  validationMaxLength: { one: 'Внесете најмногу {0} знак.', other: 'Внесете најмногу {0} знаци.' },
  validationRangeLength: { one: 'Внесете вредност долга од {0} до {1} знак.', other: 'Внесете вредност долга од {0} до {1} знаци.' },
  validationNumber: 'Внесете важечки број.',
  validationDigits: 'Внесете само цифри.',
  validationEmail: 'Внесете важечка адреса на е-пошта.',
  validationUrl: 'Внесете важечка URL-адреса.',
  validationDate: 'Внесете важечки датум.',
  validationDateIso: 'Внесете важечки датум (ISO).',
  validationCreditcard: 'Внесете важечки број на кредитна картичка.',
  validationTel: 'Внесете важечки телефонски број.',
  validationPattern: 'Внесете точна вредност.',
  validationValidate: 'Внесете точна вредност.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'горен раб',
  bottom: 'долен раб',
  start: 'почетен раб',
  end: 'краен раб',
  topStart: 'горен почетен агол',
  topEnd: 'горен краен агол',
  bottomStart: 'долен почетен агол',
  bottomEnd: 'долен краен агол',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Затвори',
  moved: (position: { readonly x: number; readonly y: number }): string => `Нова позиција: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Нова големина: ${size.width} × ${size.height}`,
  resize: 'Промени ја големината',
  resizeEdge: (edge: string): string => `Промени ја големината (${EDGES[edge] ?? edge})`,
});
