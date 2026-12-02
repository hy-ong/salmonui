// Kyrgyz text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'үстүнкү чети',
  bottom: 'астыңкы чети',
  start: 'сол чети',
  end: 'оң чети',
  topStart: 'үстүнкү сол бурчу',
  topEnd: 'үстүнкү оң бурчу',
  bottomStart: 'астыңкы сол бурчу',
  bottomEnd: 'астыңкы оң бурчу',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Бул талааны толтуруу милдеттүү.',
  validationMin: 'Маани {0} же андан чоң болушу керек.',
  validationMax: 'Маани {0} же андан кичине болушу керек.',
  validationRange: 'Маани {0} жана {1} аралыгында болушу керек.',
  validationMinLength: 'Кеминде {0} символ киргизиңиз.',
  validationMaxLength: 'Эң көп дегенде {0} символ киргизиңиз.',
  validationRangeLength: 'Символдордун саны {0} жана {1} аралыгында болушу керек.',
  validationNumber: 'Жарактуу сан киргизиңиз.',
  validationDigits: 'Цифраларды гана киргизиңиз.',
  validationEmail: 'Жарактуу электрондук почта дарегин киргизиңиз.',
  validationUrl: 'Жарактуу URL киргизиңиз.',
  validationDate: 'Жарактуу күндү киргизиңиз.',
  validationDateIso: 'Жарактуу күндү киргизиңиз (ISO).',
  validationCreditcard: 'Кредиттик картанын жарактуу номерин киргизиңиз.',
  validationTel: 'Жарактуу телефон номерин киргизиңиз.',
  validationPattern: 'Туура маани киргизиңиз.',
  validationValidate: 'Туура маани киргизиңиз.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Жабуу',
  moved: (position: { readonly x: number; readonly y: number }): string => `Жаңы орду: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Жаңы өлчөмү: ${size.width} × ${size.height}`,
  resize: 'Өлчөмүн өзгөртүү',
  resizeEdge: (edge: string): string => `Өлчөмүн өзгөртүү (${EDGES[edge] ?? edge})`,
});
