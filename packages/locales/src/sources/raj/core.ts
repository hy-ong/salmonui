// Rajasthani text of the @salmonui/core families (Devanagari, Marwari-based
// standard). Rajasthani has no plural forms in CLDR, so plural texts have
// `other` only.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'ओ खानो भरणो जरूरी है।',
  validationMin: '{0} सूं बेसी या बरोबर मान भरो।',
  validationMax: '{0} सूं कम या बरोबर मान भरो।',
  validationRange: '{0} अर {1} रै बिचाळै रो मान भरो।',
  validationMinLength: { other: 'कम सूं कम {0} आखर भरो।' },
  validationMaxLength: { other: '{0} सूं बेसी आखर मत भरो।' },
  validationRangeLength: { other: '{0} सूं {1} आखरां तांई रो मान भरो।' },
  validationNumber: 'सही संख्या भरो।',
  validationDigits: 'फगत अंक भरो।',
  validationEmail: 'सही ईमेल पतो भरो।',
  validationUrl: 'सही URL भरो।',
  validationDate: 'सही तारीख भरो।',
  validationDateIso: 'सही तारीख (ISO) भरो।',
  validationCreditcard: 'सही क्रेडिट कार्ड नंबर भरो।',
  validationTel: 'सही फोन नंबर भरो।',
  validationPattern: 'सही मान भरो।',
  validationValidate: 'सही मान भरो।',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'ऊपरलो किनारो',
  bottom: 'नीचलो किनारो',
  start: 'डावो किनारो',
  end: 'जीमणो किनारो',
  topStart: 'ऊपरलो डावो खूणो',
  topEnd: 'ऊपरलो जीमणो खूणो',
  bottomStart: 'नीचलो डावो खूणो',
  bottomEnd: 'नीचलो जीमणो खूणो',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'बंद करो',
  moved: (position: { readonly x: number; readonly y: number }): string => `${position.x}, ${position.y} पर सरकायो`,
  resized: (size: { readonly width: number; readonly height: number }): string => `आकार बदळ्यो: ${size.width} × ${size.height}`,
  resize: 'आकार बदळो',
  resizeEdge: (edge: string): string => `आकार बदळो (${EDGES[edge] ?? edge})`,
});
