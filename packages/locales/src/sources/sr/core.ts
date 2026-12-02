// Serbian (Cyrillic, Ekavian) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

/** Validation messages of every form field; `{0}` / `{1}` are the rule arguments. */
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Ово поље је обавезно.',
  validationMin: 'Унесите вредност која није мања од {0}.',
  validationMax: 'Унесите вредност која није већа од {0}.',
  validationRange: 'Унесите вредност између {0} и {1}.',
  validationMinLength: {
    one: 'Унесите најмање {0} знак.',
    few: 'Унесите најмање {0} знака.',
    other: 'Унесите најмање {0} знакова.',
  },
  validationMaxLength: {
    one: 'Унесите највише {0} знак.',
    few: 'Унесите највише {0} знака.',
    other: 'Унесите највише {0} знакова.',
  },
  // The form follows {1}, which needs the genitive here.
  validationRangeLength: {
    one: 'Унесите вредност дужине од {0} до {1} знака.',
    few: 'Унесите вредност дужине од {0} до {1} знака.',
    other: 'Унесите вредност дужине од {0} до {1} знакова.',
  },
  validationNumber: 'Унесите исправан број.',
  validationDigits: 'Унесите само цифре.',
  validationEmail: 'Унесите исправну адресу е-поште.',
  validationUrl: 'Унесите исправну URL адресу.',
  validationDate: 'Унесите исправан датум.',
  validationDateIso: 'Унесите исправан датум (ISO).',
  validationCreditcard: 'Унесите исправан број платне картице.',
  validationTel: 'Унесите исправан број телефона.',
  validationPattern: 'Унесите исправну вредност.',
  validationValidate: 'Унесите исправну вредност.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'горња ивица',
  bottom: 'доња ивица',
  start: 'лева ивица',
  end: 'десна ивица',
  topStart: 'горњи леви угао',
  topEnd: 'горњи десни угао',
  bottomStart: 'доњи леви угао',
  bottomEnd: 'доњи десни угао',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Затвори',
  moved: (position: { readonly x: number; readonly y: number }): string => `Премештено на ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Нова величина: ${size.width} × ${size.height}`,
  resize: 'Промени величину',
  resizeEdge: (edge: string): string => `Промени величину (${EDGES[edge] ?? edge})`,
});
