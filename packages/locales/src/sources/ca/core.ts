// Catalan text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

// The Data Grid and the Query Builder repeat the same messages.
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Aquest camp és obligatori.',
  validationMin: 'Introduïu un valor igual o superior a {0}.',
  validationMax: 'Introduïu un valor igual o inferior a {0}.',
  validationRange: 'Introduïu un valor entre {0} i {1}.',
  validationMinLength: { one: 'Introduïu com a mínim {0} caràcter.', many: 'Introduïu com a mínim {0} de caràcters.', other: 'Introduïu com a mínim {0} caràcters.' },
  validationMaxLength: { one: 'Introduïu com a màxim {0} caràcter.', many: 'Introduïu com a màxim {0} de caràcters.', other: 'Introduïu com a màxim {0} caràcters.' },
  validationRangeLength: 'Introduïu un valor amb un nombre de caràcters entre {0} i {1}.',
  validationNumber: 'Introduïu un nombre vàlid.',
  validationDigits: 'Introduïu només dígits.',
  validationEmail: 'Introduïu una adreça electrònica vàlida.',
  validationUrl: 'Introduïu un URL vàlid.',
  validationDate: 'Introduïu una data vàlida.',
  validationDateIso: 'Introduïu una data vàlida (ISO).',
  validationCreditcard: 'Introduïu un número de targeta de crèdit vàlid.',
  validationTel: 'Introduïu un número de telèfon vàlid.',
  validationPattern: 'Introduïu un valor correcte.',
  validationValidate: 'Introduïu un valor correcte.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'part superior',
  bottom: 'part inferior',
  start: 'inici',
  end: 'final',
  topStart: 'part superior, inici',
  topEnd: 'part superior, final',
  bottomStart: 'part inferior, inici',
  bottomEnd: 'part inferior, final',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Tanca',
  moved: (position: { readonly x: number; readonly y: number }): string => `Nova posició: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Nova mida: ${size.width} × ${size.height}`,
  resize: 'Canvia la mida',
  resizeEdge: (edge: string): string => `Canvia la mida (${EDGES[edge] ?? edge})`,
});
