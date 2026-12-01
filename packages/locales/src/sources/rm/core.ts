// Romansh (Rumantsch Grischun) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Quest champ è obligatoric.',
  validationMin: 'Endatescha ina valur pli gronda u identica a {0}.',
  validationMax: 'Endatescha ina valur pli pitschna u identica a {0}.',
  validationRange: 'Endatescha ina valur tranter {0} e {1}.',
  validationMinLength: { one: 'Endatescha almain {0} caracter.', other: 'Endatescha almain {0} caracters.' },
  validationMaxLength: { one: 'Endatescha maximalmain {0} caracter.', other: 'Endatescha maximalmain {0} caracters.' },
  validationRangeLength: { one: 'Endatescha ina valur cun {0} fin {1} caracter.', other: 'Endatescha ina valur cun {0} fin {1} caracters.' },
  validationNumber: 'Endatescha in dumber valid.',
  validationDigits: 'Endatescha mo cifras.',
  validationEmail: 'Endatescha ina adressa dad e-mail valida.',
  validationUrl: 'Endatescha in URL valid.',
  validationDate: 'Endatescha ina data valida.',
  validationDateIso: 'Endatescha ina data valida (ISO).',
  validationCreditcard: 'Endatescha in numer da carta da credit valid.',
  validationTel: 'Endatescha in numer da telefon valid.',
  validationPattern: 'Endatescha ina valur correcta.',
  validationValidate: 'Endatescha ina valur correcta.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'sura',
  bottom: 'sut',
  start: 'sanester',
  end: 'dretg',
  topStart: 'sura a sanestra',
  topEnd: 'sura a dretga',
  bottomStart: 'sut a sanestra',
  bottomEnd: 'sut a dretga',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Serrar',
  moved: (position: { readonly x: number; readonly y: number }): string => `Spustà a ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Grondezza midada a ${size.width} × ${size.height}`,
  resize: 'Midar la grondezza',
  resizeEdge: (edge: string): string => `Midar la grondezza (ur ${EDGES[edge] ?? edge})`,
});
