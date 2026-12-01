// Occitan (Languedocien standard) text of the @salmonui/core families. The
// Data Grid and the Query Builder repeat the same messages.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Aqueste camp es obligatòri.',
  validationMin: 'Picatz una valor superiora o egala a {0}.',
  validationMax: 'Picatz una valor inferiora o egala a {0}.',
  validationRange: 'Picatz una valor entre {0} e {1}.',
  validationMinLength: 'Nombre minimal de caractèrs: {0}.',
  validationMaxLength: 'Nombre maximal de caractèrs: {0}.',
  validationRangeLength: 'Picatz una valor de {0} a {1} caractèrs de long.',
  validationNumber: 'Picatz un nombre valid.',
  validationDigits: 'Picatz sonque de chifras.',
  validationEmail: 'Picatz una adreça electronica valida.',
  validationUrl: 'Picatz una URL valida.',
  validationDate: 'Picatz una data valida.',
  validationDateIso: 'Picatz una data valida (ISO).',
  validationCreditcard: 'Picatz un numèro de carta de crèdit valid.',
  validationTel: 'Picatz un numèro de telefòn valid.',
  validationPattern: 'Picatz una valor corrècta.',
  validationValidate: 'Picatz una valor corrècta.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'naut',
  bottom: 'bas',
  start: 'començament',
  end: 'fin',
  topStart: 'naut, començament',
  topEnd: 'naut, fin',
  bottomStart: 'bas, començament',
  bottomEnd: 'bas, fin',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Tampar',
  moved: (position: { readonly x: number; readonly y: number }): string => `Desplaçat a ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Redimensionat a ${size.width} × ${size.height}`,
  resize: 'Redimensionar',
  resizeEdge: (edge: string): string => `Redimensionar (${EDGES[edge] ?? edge})`,
});
