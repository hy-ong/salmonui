// Zhuang (Standard Zhuang, Latin orthography) text of the @salmonui/core
// families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Lan neix itdingh aeu dienz.',
  validationMin: 'Cingj dienz aen ciz mbouj noix gvaq {0}.',
  validationMax: 'Cingj dienz aen ciz mbouj lai gvaq {0}.',
  validationRange: 'Cingj dienz aen ciz youq {0} daengz {1} ndawde.',
  validationMinLength: { other: 'Cingj dienz ceiq noix {0} aen cih.' },
  validationMaxLength: { other: 'Cingj dienz mbouj lai gvaq {0} aen cih.' },
  validationRangeLength: { other: 'Cingj dienz {0} daengz {1} aen cih.' },
  validationNumber: 'Cingj dienz aen soq doiq.',
  validationDigits: 'Cingj dan dienz soqcih.',
  validationEmail: 'Cingj dienz dieg dienhyouz doiq.',
  validationUrl: 'Cingj dienz URL doiq.',
  validationDate: 'Cingj dienz ngoenzgeiz doiq.',
  validationDateIso: 'Cingj dienz ngoenzgeiz doiq (ISO).',
  validationCreditcard: 'Cingj dienz hauhmaj saenqyunghgaj doiq.',
  validationTel: 'Cingj dienz hauhmaj dienhvah doiq.',
  validationPattern: 'Cingj dienz aen ciz doiq.',
  validationValidate: 'Cingj dienz aen ciz doiq.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'gwnz',
  bottom: 'laj',
  start: 'baihswix',
  end: 'baihgvaz',
  topStart: 'gwnz baihswix',
  topEnd: 'gwnz baihgvaz',
  bottomStart: 'laj baihswix',
  bottomEnd: 'laj baihgvaz',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Haep',
  moved: (position: { readonly x: number; readonly y: number }): string => `Senj daengz ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Gaij hung iq baenz ${size.width} × ${size.height}`,
  resize: 'Gaij hung iq',
  resizeEdge: (edge: string): string => `Gaij hung iq (${EDGES[edge] ?? edge})`,
});
