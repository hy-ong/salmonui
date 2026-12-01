// Basque text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

// The Data Grid and the Query Builder repeat the same messages.
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Eremu hau nahitaezkoa da.',
  validationMin: 'Onartutako balio txikiena: {0}.',
  validationMax: 'Onartutako balio handiena: {0}.',
  validationRange: 'Balioak tarte honetan egon behar du: {0} – {1}.',
  validationMinLength: { one: 'Idatzi gutxienez karaktere bat.', other: 'Idatzi gutxienez {0} karaktere.' },
  validationMaxLength: { one: 'Idatzi gehienez karaktere bat.', other: 'Idatzi gehienez {0} karaktere.' },
  validationRangeLength: 'Karaktere kopuruak tarte honetan egon behar du: {0} – {1}.',
  validationNumber: 'Idatzi baliozko zenbaki bat.',
  validationDigits: 'Idatzi digituak soilik.',
  validationEmail: 'Idatzi baliozko helbide elektroniko bat.',
  validationUrl: 'Idatzi baliozko URL bat.',
  validationDate: 'Idatzi baliozko data bat.',
  validationDateIso: 'Idatzi baliozko data bat (ISO).',
  validationCreditcard: 'Idatzi baliozko kreditu-txartel zenbaki bat.',
  validationTel: 'Idatzi baliozko telefono-zenbaki bat.',
  validationPattern: 'Idatzi balio zuzen bat.',
  validationValidate: 'Idatzi balio zuzen bat.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'goialdea',
  bottom: 'behealdea',
  start: 'hasiera',
  end: 'amaiera',
  topStart: 'goialdea, hasiera',
  topEnd: 'goialdea, amaiera',
  bottomStart: 'behealdea, hasiera',
  bottomEnd: 'behealdea, amaiera',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Itxi',
  moved: (position: { readonly x: number; readonly y: number }): string => `Kokapen berria: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Tamaina berria: ${size.width} × ${size.height}`,
  resize: 'Aldatu tamaina',
  resizeEdge: (edge: string): string => `Aldatu tamaina (${EDGES[edge] ?? edge})`,
});
