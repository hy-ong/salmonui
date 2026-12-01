// Chuvash text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

const EDGES: Readonly<Record<string, string>> = {
  top: 'ҫӳлте',
  bottom: 'аялта',
  start: 'пуҫламӑшӗнче',
  end: 'вӗҫӗнче',
  topStart: 'ҫӳлте, пуҫламӑшӗнче',
  topEnd: 'ҫӳлте, вӗҫӗнче',
  bottomStart: 'аялта, пуҫламӑшӗнче',
  bottomEnd: 'аялта, вӗҫӗнче',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Ку уя тултармалла.',
  validationMin: 'Пӗлтерӗш {0} е унтан пысӑкрах пулмалла.',
  validationMax: 'Пӗлтерӗш {0} е унтан пӗчӗкрех пулмалла.',
  validationRange: 'Пӗлтерӗш {0} тата {1} хушшинче пулмалла.',
  validationMinLength: 'Сахалтан та {0} символ кӗртӗр.',
  validationMaxLength: 'Чи нумаййи {0} символ кӗртме юрать.',
  validationRangeLength: 'Символсен шучӗ {0} тата {1} хушшинче пулмалла.',
  validationNumber: 'Тӗрӗс хисеп кӗртӗр.',
  validationDigits: 'Цифрӑсем кӑна кӗртӗр.',
  validationEmail: 'Электронлӑ почтӑн тӗрӗс адресне кӗртӗр.',
  validationUrl: 'Тӗрӗс URL кӗртӗр.',
  validationDate: 'Тӗрӗс дата кӗртӗр.',
  validationDateIso: 'Тӗрӗс дата кӗртӗр (ISO).',
  validationCreditcard: 'Кредит карттин тӗрӗс номерне кӗртӗр.',
  validationTel: 'Телефонӑн тӗрӗс номерне кӗртӗр.',
  validationPattern: 'Тӗрӗс пӗлтерӗш кӗртӗр.',
  validationValidate: 'Тӗрӗс пӗлтерӗш кӗртӗр.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Хуп',
  moved: (position: { readonly x: number; readonly y: number }): string => `Куҫарнӑ: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Виҫине улӑштарнӑ: ${size.width} × ${size.height}`,
  resize: 'Виҫине улӑштар',
  resizeEdge: (edge: string): string => `Виҫине улӑштар (${EDGES[edge] ?? edge})`,
});
