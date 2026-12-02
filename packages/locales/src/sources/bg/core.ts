// Bulgarian text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Това поле е задължително.',
  validationMin: 'Въведете стойност, по-голяма или равна на {0}.',
  validationMax: 'Въведете стойност, по-малка или равна на {0}.',
  validationRange: 'Въведете стойност между {0} и {1}.',
  validationMinLength: { one: 'Въведете поне {0} знак.', other: 'Въведете поне {0} знака.' },
  validationMaxLength: { one: 'Въведете най-много {0} знак.', other: 'Въведете най-много {0} знака.' },
  validationRangeLength: { one: 'Въведете стойност с дължина от {0} до {1} знак.', other: 'Въведете стойност с дължина от {0} до {1} знака.' },
  validationNumber: 'Въведете валидно число.',
  validationDigits: 'Въведете само цифри.',
  validationEmail: 'Въведете валиден имейл адрес.',
  validationUrl: 'Въведете валиден URL адрес.',
  validationDate: 'Въведете валидна дата.',
  validationDateIso: 'Въведете валидна дата (ISO).',
  validationCreditcard: 'Въведете валиден номер на кредитна карта.',
  validationTel: 'Въведете валиден телефонен номер.',
  validationPattern: 'Въведете правилна стойност.',
  validationValidate: 'Въведете правилна стойност.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'горен край',
  bottom: 'долен край',
  start: 'ляв край',
  end: 'десен край',
  topStart: 'горен ляв ъгъл',
  topEnd: 'горен десен ъгъл',
  bottomStart: 'долен ляв ъгъл',
  bottomEnd: 'долен десен ъгъл',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Затваряне',
  moved: (position: { readonly x: number; readonly y: number }): string => `Нова позиция: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Нов размер: ${size.width} × ${size.height}`,
  resize: 'Преоразмеряване',
  resizeEdge: (edge: string): string => `Преоразмеряване (${EDGES[edge] ?? edge})`,
});
