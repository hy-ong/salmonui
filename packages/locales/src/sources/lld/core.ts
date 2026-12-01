// Ladin (Val Badia, the variety of the CLDR lld data) text of the
// @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Chësc ciamp é obligatorich.',
  validationMin: 'Scrí ite na valur plü granda o avalia a {0}.',
  validationMax: 'Scrí ite na valur plü picia o avalia a {0}.',
  validationRange: 'Scrí ite na valur danter {0} y {1}.',
  validationMinLength: { one: 'Scrí ite almanco {0} carater.', many: 'Scrí ite almanco {0} caraters.', other: 'Scrí ite almanco {0} caraters.' },
  validationMaxLength: { one: 'Scrí ite al plü {0} carater.', many: 'Scrí ite al plü {0} caraters.', other: 'Scrí ite al plü {0} caraters.' },
  validationRangeLength: { one: 'Scrí ite na valur da {0} a {1} carater.', many: 'Scrí ite na valur da {0} a {1} caraters.', other: 'Scrí ite na valur da {0} a {1} caraters.' },
  validationNumber: 'Scrí ite n numer valid.',
  validationDigits: 'Scrí ite ma zifres.',
  validationEmail: 'Scrí ite n’adressa e-mail valida.',
  validationUrl: 'Scrí ite n URL valid.',
  validationDate: 'Scrí ite na data valida.',
  validationDateIso: 'Scrí ite na data valida (ISO).',
  validationCreditcard: 'Scrí ite n numer de carta de credit valid.',
  validationTel: 'Scrí ite n numer de telefon valid.',
  validationPattern: 'Scrí ite na valur corëta.',
  validationValidate: 'Scrí ite na valur corëta.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'sura',
  bottom: 'sot',
  start: 'a man ciampa',
  end: 'a man dreta',
  topStart: 'sura a man ciampa',
  topEnd: 'sura a man dreta',
  bottomStart: 'sot a man ciampa',
  bottomEnd: 'sot a man dreta',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Stlüje',
  moved: (position: { readonly x: number; readonly y: number }): string => `Posiziun nöia: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Grandeza nöia: ${size.width} × ${size.height}`,
  resize: 'Mudé la grandeza',
  resizeEdge: (edge: string): string => `Mudé la grandeza (ur ${EDGES[edge] ?? edge})`,
});
