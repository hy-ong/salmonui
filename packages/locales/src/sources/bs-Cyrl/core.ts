// Bosnian (Cyrillic) text of the @salmonui/core families. The length messages follow
// their last number ({0}, or {1} of the range).
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Ово поље је обавезно.',
  validationMin: 'Унесите вриједност која је најмање {0}.',
  validationMax: 'Унесите вриједност која је највише {0}.',
  validationRange: 'Унесите вриједност између {0} и {1}.',
  validationMinLength: { one: 'Унесите најмање {0} знак.', few: 'Унесите најмање {0} знака.', other: 'Унесите најмање {0} знакова.' },
  validationMaxLength: { one: 'Унесите највише {0} знак.', few: 'Унесите највише {0} знака.', other: 'Унесите највише {0} знакова.' },
  validationRangeLength: {
    one: 'Унесите вриједност дужине од {0} до {1} знака.',
    few: 'Унесите вриједност дужине од {0} до {1} знака.',
    other: 'Унесите вриједност дужине од {0} до {1} знакова.',
  },
  validationNumber: 'Унесите исправан број.',
  validationDigits: 'Унесите само цифре.',
  validationEmail: 'Унесите исправну адресу е-поште.',
  validationUrl: 'Унесите исправан URL.',
  validationDate: 'Унесите исправан датум.',
  validationDateIso: 'Унесите исправан датум (ISO).',
  validationCreditcard: 'Унесите исправан број кредитне картице.',
  validationTel: 'Унесите исправан број телефона.',
  validationPattern: 'Унесите исправну вриједност.',
  validationValidate: 'Унесите исправну вриједност.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'горња ивица',
  bottom: 'доња ивица',
  start: 'лијева ивица',
  end: 'десна ивица',
  topStart: 'горњи лијеви угао',
  topEnd: 'горњи десни угао',
  bottomStart: 'доњи лијеви угао',
  bottomEnd: 'доњи десни угао',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Затвори',
  moved: (position: { readonly x: number; readonly y: number }): string => `Нова позиција: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Нова величина: ${size.width} × ${size.height}`,
  resize: 'Промијени величину',
  resizeEdge: (edge: string): string => `Промијени величину (${EDGES[edge] ?? edge})`,
});
