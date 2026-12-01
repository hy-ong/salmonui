// uk text of the @salmonui/core families (see ../uk.ts): the shared
// form field validation messages and the dialog core (Dialog, AlertDialog,
// Drawer).

import type { LocalePack } from '../../locale-pack.js';

/** Validation messages of every form field; `{0}` / `{1}` are the rule arguments. */
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Це поле обов’язкове.',
  validationMin: 'Введіть значення, не менше ніж {0}.',
  validationMax: 'Введіть значення, не більше ніж {0}.',
  validationRange: 'Введіть значення від {0} до {1}.',
  validationMinLength: 'Мінімальна кількість символів: {0}.',
  validationMaxLength: 'Максимальна кількість символів: {0}.',
  validationRangeLength: 'Допустима кількість символів: від {0} до {1}.',
  validationNumber: 'Введіть правильне число.',
  validationDigits: 'Вводьте лише цифри.',
  validationEmail: 'Введіть дійсну адресу електронної пошти.',
  validationUrl: 'Введіть правильну URL-адресу.',
  validationDate: 'Введіть правильну дату.',
  validationDateIso: 'Введіть правильну дату (ISO).',
  validationCreditcard: 'Введіть дійсний номер кредитної картки.',
  validationTel: 'Введіть дійсний номер телефону.',
  validationPattern: 'Введіть правильне значення.',
  validationValidate: 'Введіть правильне значення.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Закрити',
  moved: (position: { readonly x: number; readonly y: number }): string => `Нове положення: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Новий розмір: ${size.width} × ${size.height}`,
  resize: 'Змінити розмір',
  // Logical edges named for left-to-right text (`start` is the left edge).
  resizeEdge: (edge: string): string => `Змінити розмір (${EDGES[edge] ?? edge})`,
});

const EDGES: Readonly<Record<string, string>> = { top: 'верхній край', bottom: 'нижній край', start: 'лівий край', end: 'правий край', topStart: 'лівий верхній кут', topEnd: 'правий верхній кут', bottomStart: 'лівий нижній кут', bottomEnd: 'правий нижній кут' };
