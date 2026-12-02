// Azerbaijani (Cyrillic script) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Бу саһә мүтләг долдурулмалыдыр.',
  validationMin: '{0} вә ја даһа бөјүк дәјәр дахил един.',
  validationMax: '{0} вә ја даһа кичик дәјәр дахил един.',
  validationRange: '{0} – {1} аралығында дәјәр дахил един.',
  validationMinLength: 'Ән азы {0} символ дахил един.',
  validationMaxLength: 'Ән чоху {0} символ дахил един.',
  validationRangeLength: 'Узунлуғу {0} – {1} символ олан дәјәр дахил един.',
  validationNumber: 'Дүзҝүн әдәд дахил един.',
  validationDigits: 'Јалныз рәгәм дахил един.',
  validationEmail: 'Дүзҝүн е-почт үнваны дахил един.',
  validationUrl: 'Дүзҝүн URL дахил един.',
  validationDate: 'Дүзҝүн тарих дахил един.',
  validationDateIso: 'Дүзҝүн тарих дахил един (ISO).',
  validationCreditcard: 'Дүзҝүн кредит карты нөмрәси дахил един.',
  validationTel: 'Дүзҝүн телефон нөмрәси дахил един.',
  validationPattern: 'Дүзҝүн дәјәр дахил един.',
  validationValidate: 'Дүзҝүн дәјәр дахил един.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'јухары кәнар',
  bottom: 'ашағы кәнар',
  start: 'сол кәнар',
  end: 'сағ кәнар',
  topStart: 'јухары сол күнҹ',
  topEnd: 'јухары сағ күнҹ',
  bottomStart: 'ашағы сол күнҹ',
  bottomEnd: 'ашағы сағ күнҹ',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Бағла',
  moved: (position: { readonly x: number; readonly y: number }): string => `Јени мөвге: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Јени өлчү: ${size.width} × ${size.height}`,
  resize: 'Өлчүсүнү дәјиш',
  // Logical edges named for left-to-right text (`start` is the left edge).
  resizeEdge: (edge: string): string => `Өлчүсүнү дәјиш (${EDGES[edge] ?? edge})`,
});
