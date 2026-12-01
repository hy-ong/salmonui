// Lombard (Western Lombard, in the classical Milanese-based spelling of the
// CLDR lmo data) text of the @salmonui/core families. "caratter" does not
// change in the plural.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Quest camp l’è obligatori.',
  validationMin: 'Mett dent on valor pussee grand o compagn de {0}.',
  validationMax: 'Mett dent on valor pussee piccol o compagn de {0}.',
  validationRange: 'Mett dent on valor tra {0} e {1}.',
  validationMinLength: { other: 'Mett dent almanch {0} caratter.' },
  validationMaxLength: { other: 'Mett dent al massim {0} caratter.' },
  validationRangeLength: { other: 'Mett dent on valor longh de {0} a {1} caratter.' },
  validationNumber: 'Mett dent on numer valid.',
  validationDigits: 'Mett dent domà cifer.',
  validationEmail: 'Mett dent on indirizz e-mail valid.',
  validationUrl: 'Mett dent on URL valid.',
  validationDate: 'Mett dent ona data valida.',
  validationDateIso: 'Mett dent ona data valida (ISO).',
  validationCreditcard: 'Mett dent on numer de carta de credit valid.',
  validationTel: 'Mett dent on numer de telefon valid.',
  validationPattern: 'Mett dent on valor giust.',
  validationValidate: 'Mett dent on valor giust.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'de sora',
  bottom: 'de sota',
  start: 'a sinistra',
  end: 'a destra',
  topStart: 'de sora a sinistra',
  topEnd: 'de sora a destra',
  bottomStart: 'de sota a sinistra',
  bottomEnd: 'de sota a destra',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Serrà',
  moved: (position: { readonly x: number; readonly y: number }): string => `Posizion noeuva: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Dimension noeuva: ${size.width} × ${size.height}`,
  resize: 'Cambià la dimension',
  resizeEdge: (edge: string): string => `Cambià la dimension (bord ${EDGES[edge] ?? edge})`,
});
