// Interlingua text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Iste campo es obligatori.',
  validationMin: 'Per favor insere un valor major o equal a {0}.',
  validationMax: 'Per favor insere un valor minor o equal a {0}.',
  validationRange: 'Per favor insere un valor inter {0} e {1}.',
  validationMinLength: { one: 'Per favor insere al minus {0} character.', other: 'Per favor insere al minus {0} characteres.' },
  validationMaxLength: { one: 'Per favor insere non plus de {0} character.', other: 'Per favor insere non plus de {0} characteres.' },
  validationRangeLength: {
    one: 'Per favor insere un valor de {0} a {1} character.',
    other: 'Per favor insere un valor de {0} a {1} characteres.',
  },
  validationNumber: 'Per favor insere un numero valide.',
  validationDigits: 'Per favor insere solmente cifras.',
  validationEmail: 'Per favor insere un adresse de e-mail valide.',
  validationUrl: 'Per favor insere un URL valide.',
  validationDate: 'Per favor insere un data valide.',
  validationDateIso: 'Per favor insere un data valide (ISO).',
  validationCreditcard: 'Per favor insere un numero de carta de credito valide.',
  validationTel: 'Per favor insere un numero de telephono valide.',
  validationPattern: 'Per favor insere un valor correcte.',
  validationValidate: 'Per favor insere un valor correcte.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'bordo superior',
  bottom: 'bordo inferior',
  start: 'bordo sinistre',
  end: 'bordo dextre',
  topStart: 'angulo superior sinistre',
  topEnd: 'angulo superior dextre',
  bottomStart: 'angulo inferior sinistre',
  bottomEnd: 'angulo inferior dextre',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Clauder',
  moved: (position: { readonly x: number; readonly y: number }): string => `Nove position: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Nove dimension: ${size.width} × ${size.height}`,
  resize: 'Redimensionar',
  // Logical edges named for left-to-right text (`start` is the left edge).
  resizeEdge: (edge: string): string => `Redimensionar (${EDGES[edge] ?? edge})`,
});
