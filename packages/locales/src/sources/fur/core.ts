// Friulian text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Chest cjamp al è obligatori.',
  validationMin: 'Inserìs un valôr plui grant o compagn di {0}.',
  validationMax: 'Inserìs un valôr plui piçul o compagn di {0}.',
  validationRange: 'Inserìs un valôr tra {0} e {1}.',
  validationMinLength: { one: 'Inserìs almancul {0} caratar.', other: 'Inserìs almancul {0} caratars.' },
  validationMaxLength: { one: 'Inserìs no plui di {0} caratar.', other: 'Inserìs no plui di {0} caratars.' },
  validationRangeLength: { one: 'Inserìs un valôr lunc di {0} a {1} caratar.', other: 'Inserìs un valôr lunc di {0} a {1} caratars.' },
  validationNumber: 'Inserìs un numar valit.',
  validationDigits: 'Inserìs dome cifris.',
  validationEmail: 'Inserìs une direzion di pueste eletroniche valide.',
  validationUrl: 'Inserìs un URL valit.',
  validationDate: 'Inserìs une date valide.',
  validationDateIso: 'Inserìs une date valide (ISO).',
  validationCreditcard: 'Inserìs un numar di cjarte di credit valit.',
  validationTel: 'Inserìs un numar di telefon valit.',
  validationPattern: 'Inserìs un valôr just.',
  validationValidate: 'Inserìs un valôr just.',
});

// Edges of a resizable dialog; start and end follow the reading direction.
const EDGES: Readonly<Record<string, string>> = {
  top: 'sore',
  bottom: 'sot',
  start: 'inizi',
  end: 'fin',
  topStart: 'sore, inizi',
  topEnd: 'sore, fin',
  bottomStart: 'sot, inizi',
  bottomEnd: 'sot, fin',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Siere',
  moved: (position: { readonly x: number; readonly y: number }): string => `Posizion gnove: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Dimension gnove: ${size.width} × ${size.height}`,
  resize: 'Cambie dimension',
  resizeEdge: (edge: string): string => `Cambie dimension (${EDGES[edge] ?? edge})`,
});
