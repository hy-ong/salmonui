// Turkmen text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'ýokarky gyra',
  bottom: 'aşaky gyra',
  start: 'çep gyra',
  end: 'sag gyra',
  topStart: 'ýokarky çep burç',
  topEnd: 'ýokarky sag burç',
  bottomStart: 'aşaky çep burç',
  bottomEnd: 'aşaky sag burç',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Bu meýdany doldurmak hökmany.',
  validationMin: '{0} ýa-da ondan uly baha giriziň.',
  validationMax: '{0} ýa-da ondan kiçi baha giriziň.',
  validationRange: '{0} – {1} aralygynda baha giriziň.',
  validationMinLength: { one: 'Azyndan {0} nyşan giriziň.', other: 'Azyndan {0} nyşan giriziň.' },
  validationMaxLength: { one: 'Iň köp {0} nyşan giriziň.', other: 'Iň köp {0} nyşan giriziň.' },
  validationRangeLength: 'Rugsat edilýän uzynlykda baha giriziň. Nyşan sany: {0} – {1}.',
  validationNumber: 'Dogry san giriziň.',
  validationDigits: 'Diňe sifr giriziň.',
  validationEmail: 'Dogry e-poçta salgysyny giriziň.',
  validationUrl: 'Dogry URL giriziň.',
  validationDate: 'Dogry sene giriziň.',
  validationDateIso: 'Dogry sene giriziň (ISO).',
  validationCreditcard: 'Kredit kartynyň dogry belgisini giriziň.',
  validationTel: 'Dogry telefon belgisini giriziň.',
  validationPattern: 'Dogry baha giriziň.',
  validationValidate: 'Dogry baha giriziň.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Ýap',
  moved: (position: { readonly x: number; readonly y: number }): string => `Täze orny: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Täze ölçegi: ${size.width} × ${size.height}`,
  resize: 'Ölçegini üýtget',
  resizeEdge: (edge: string): string => `Ölçegini üýtget (${EDGES[edge] ?? edge})`,
});
