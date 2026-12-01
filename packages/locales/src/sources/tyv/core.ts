// Tuvan text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Бо шөлдү долдурары албан.',
  validationMin: 'Эң бичези: {0}. Ындыг азы оон улуг хемчээл киириңер.',
  validationMax: 'Эң улуу: {0}. Ындыг азы оон биче хемчээл киириңер.',
  validationRange: 'Хемчээл {0} – {1} аразында болур ужурлуг.',
  validationMinLength: 'Үжүк саны эң аз дээрге: {0}.',
  validationMaxLength: 'Үжүк саны эң хөй дээрге: {0}.',
  validationRangeLength: 'Үжүк саны {0} – {1} аразында болур ужурлуг.',
  validationNumber: 'Шын сан киириңер.',
  validationDigits: 'Чүгле саннар киириңер.',
  validationEmail: 'Шын электрон почта адрези киириңер.',
  validationUrl: 'Шын URL киириңер.',
  validationDate: 'Шын дата киириңер.',
  validationDateIso: 'Шын дата киириңер (ISO).',
  validationCreditcard: 'Шын кредит картазының дугаары киириңер.',
  validationTel: 'Шын телефон дугаары киириңер.',
  validationPattern: 'Шын хемчээл киириңер.',
  validationValidate: 'Шын хемчээл киириңер.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'үстү',
  bottom: 'адаа',
  start: 'солагай',
  end: 'оң',
  topStart: 'үстү солагай',
  topEnd: 'үстү оң',
  bottomStart: 'адаа солагай',
  bottomEnd: 'адаа оң',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Хаар',
  moved: (position: { readonly x: number; readonly y: number }): string => `Чаа турар чери: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Чаа хемчээли: ${size.width} × ${size.height}`,
  resize: 'Хемчээлин өскертир',
  resizeEdge: (edge: string): string => `Хемчээлин өскертир (${EDGES[edge] ?? edge})`,
});
