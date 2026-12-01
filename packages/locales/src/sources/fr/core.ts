// fr text of the @salmonui/core families (see ../fr.ts): the shared
// form field validation messages and the dialog core (Dialog, AlertDialog,
// Drawer).

import type { LocalePack } from '../../locale-pack.js';

/** Validation messages of every form field; `{0}` / `{1}` are the rule arguments. */
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Ce champ est obligatoire.',
  validationMin: 'Saisissez une valeur supérieure ou égale à {0}.',
  validationMax: 'Saisissez une valeur inférieure ou égale à {0}.',
  validationRange: 'Saisissez une valeur comprise entre {0} et {1}.',
  validationMinLength: { one: 'Saisissez au moins {0} caractère.', many: 'Saisissez au moins {0} de caractères.', other: 'Saisissez au moins {0} caractères.' },
  validationMaxLength: { one: 'Saisissez au maximum {0} caractère.', many: 'Saisissez au maximum {0} de caractères.', other: 'Saisissez au maximum {0} caractères.' },
  validationRangeLength: 'Nombre de caractères autorisé : entre {0} et {1}.',
  validationNumber: 'Saisissez un nombre valide.',
  validationDigits: 'Saisissez uniquement des chiffres.',
  validationEmail: 'Saisissez une adresse e-mail valide.',
  validationUrl: 'Saisissez une URL valide.',
  validationDate: 'Saisissez une date valide.',
  validationDateIso: 'Saisissez une date valide (ISO).',
  validationCreditcard: 'Saisissez un numéro de carte bancaire valide.',
  validationTel: 'Saisissez un numéro de téléphone valide.',
  validationPattern: 'Saisissez une valeur correcte.',
  validationValidate: 'Saisissez une valeur correcte.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Fermer',
  moved: (position: { readonly x: number; readonly y: number }): string => `Nouvelle position : ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Nouvelle taille : ${size.width} × ${size.height}`,
  resize: 'Redimensionner',
  // Logical edges named for left-to-right text (`start` is the left edge).
  resizeEdge: (edge: string): string => `Redimensionner (${EDGES[edge] ?? edge})`,
});

const EDGES: Readonly<Record<string, string>> = { top: 'en haut', bottom: 'en bas', start: 'à gauche', end: 'à droite', topStart: 'en haut à gauche', topEnd: 'en haut à droite', bottomStart: 'en bas à gauche', bottomEnd: 'en bas à droite' };
