// Quechua text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

const EDGES: Readonly<Record<string, string>> = {
  top: 'hanaq',
  bottom: 'uray',
  start: 'qallariy',
  end: 'tukukuy',
  topStart: 'hanaq, qallariy',
  topEnd: 'hanaq, tukukuy',
  bottomStart: 'uray, qallariy',
  bottomEnd: 'uray, tukukuy',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Kay kitiqa huntachinapunim.',
  validationMin: 'Kay chanita qillqay: {0} utaq aswan hatun.',
  validationMax: 'Kay chanita qillqay: {0} utaq aswan huchuy.',
  validationRange: '{0} – {1} ukupi kaq chanita qillqay.',
  validationMinLength: '{0} utaq aswan achka sanampata qillqay.',
  validationMaxLength: '{0} utaq aswan pisi sanampata qillqay.',
  validationRangeLength: '{0} – {1} sanampayuq chanita qillqay.',
  validationNumber: 'Allin yupayta qillqay.',
  validationDigits: 'Dijitukunallata qillqay.',
  validationEmail: 'Allin e-mail nisqata qillqay.',
  validationUrl: 'Allin URL nisqata qillqay.',
  validationDate: 'Allin punchawta qillqay.',
  validationDateIso: 'Allin punchawta qillqay (ISO).',
  validationCreditcard: 'Manu tarhitapa allin yupayninta qillqay.',
  validationTel: 'Tilifunupa allin yupayninta qillqay.',
  validationPattern: 'Allin chanita qillqay.',
  validationValidate: 'Allin chanita qillqay.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Wichqay',
  moved: (position: { readonly x: number; readonly y: number }): string => `Kayman kuyuchisqa: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Musuq chikan: ${size.width} × ${size.height}`,
  resize: 'Chikanninta hukchay',
  resizeEdge: (edge: string): string => `Chikanninta hukchay (${EDGES[edge] ?? edge})`,
});
