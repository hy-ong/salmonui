// ru text of the @salmonui/core families (see ../ru.ts): the shared
// form field validation messages and the dialog core (Dialog, AlertDialog,
// Drawer).

import type { LocalePack } from '../../locale-pack.js';

/** Validation messages of every form field; `{0}` / `{1}` are the rule arguments. */
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Это поле обязательно для заполнения.',
  validationMin: 'Введите значение не меньше {0}.',
  validationMax: 'Введите значение не больше {0}.',
  validationRange: 'Введите значение от {0} до {1}.',
  validationMinLength: 'Минимальное количество символов: {0}.',
  validationMaxLength: 'Максимальное количество символов: {0}.',
  validationRangeLength: 'Допустимое количество символов: от {0} до {1}.',
  validationNumber: 'Введите допустимое число.',
  validationDigits: 'Вводите только цифры.',
  validationEmail: 'Введите действительный адрес электронной почты.',
  validationUrl: 'Введите допустимый URL-адрес.',
  validationDate: 'Введите допустимую дату.',
  validationDateIso: 'Введите допустимую дату (ISO).',
  validationCreditcard: 'Введите действительный номер банковской карты.',
  validationTel: 'Введите действительный номер телефона.',
  validationPattern: 'Введите правильное значение.',
  validationValidate: 'Введите правильное значение.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Закрыть',
  moved: (position: { readonly x: number; readonly y: number }): string => `Новое положение: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Новый размер: ${size.width} × ${size.height}`,
  resize: 'Изменить размер',
  // Logical edges named for left-to-right text (`start` is the left edge).
  resizeEdge: (edge: string): string => `Изменить размер (${EDGES[edge] ?? edge})`,
});

const EDGES: Readonly<Record<string, string>> = { top: 'верхний край', bottom: 'нижний край', start: 'левый край', end: 'правый край', topStart: 'левый верхний угол', topEnd: 'правый верхний угол', bottomStart: 'левый нижний угол', bottomEnd: 'правый нижний угол' };
