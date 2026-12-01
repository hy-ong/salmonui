// Romanian text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

/** Validation messages of every form field; `{0}` / `{1}` are the rule arguments. */
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Acest câmp este obligatoriu.',
  validationMin: 'Introduceți o valoare mai mare sau egală cu {0}.',
  validationMax: 'Introduceți o valoare mai mică sau egală cu {0}.',
  validationRange: 'Introduceți o valoare între {0} și {1}.',
  validationMinLength: {
    one: 'Introduceți cel puțin {0} caracter.',
    few: 'Introduceți cel puțin {0} caractere.',
    other: 'Introduceți cel puțin {0} de caractere.',
  },
  validationMaxLength: {
    one: 'Introduceți cel mult {0} caracter.',
    few: 'Introduceți cel mult {0} caractere.',
    other: 'Introduceți cel mult {0} de caractere.',
  },
  validationRangeLength: 'Introduceți o valoare cu un număr de caractere între {0} și {1}.',
  validationNumber: 'Introduceți un număr valid.',
  validationDigits: 'Introduceți numai cifre.',
  validationEmail: 'Introduceți o adresă de e-mail validă.',
  validationUrl: 'Introduceți un URL valid.',
  validationDate: 'Introduceți o dată validă.',
  validationDateIso: 'Introduceți o dată validă (ISO).',
  validationCreditcard: 'Introduceți un număr valid de card de credit.',
  validationTel: 'Introduceți un număr de telefon valid.',
  validationPattern: 'Introduceți o valoare corectă.',
  validationValidate: 'Introduceți o valoare corectă.',
});

/** Logical edges named for left-to-right text (`start` is the left edge). */
const EDGES: Readonly<Record<string, string>> = {
  top: 'marginea de sus',
  bottom: 'marginea de jos',
  start: 'marginea din stânga',
  end: 'marginea din dreapta',
  topStart: 'colțul din stânga sus',
  topEnd: 'colțul din dreapta sus',
  bottomStart: 'colțul din stânga jos',
  bottomEnd: 'colțul din dreapta jos',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Închide',
  moved: (position: { readonly x: number; readonly y: number }): string => `Poziția nouă: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Dimensiunea nouă: ${size.width} pe ${size.height}`,
  resize: 'Redimensionează',
  resizeEdge: (edge: string): string => `Redimensionează (${EDGES[edge] ?? edge})`,
});
