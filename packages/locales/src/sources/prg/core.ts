// Old Prussian (revived) text of the @salmonui/core families.
// Plural forms: `one` (1, 21, 31...) takes the singular, `zero` (0, 10-20,
// 30...) and `other` take the plural.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Stas laūks turri būt ēnpeisāts.',
  validationMin: 'Ēnpeisāiti wērtin, kawīda ast debīkesni anga līgi {0}.',
  validationMax: 'Ēnpeisāiti wērtin, kawīda ast massaisi anga līgi {0}.',
  validationRange: 'Ēnpeisāiti wērtin sirsdau {0} bhe {1}.',
  validationMinLength: {
    zero: 'Ēnpeisāiti ni massais kāigi {0} bōkstabans.',
    one: 'Ēnpeisāiti ni massais kāigi {0} bōkstaban.',
    other: 'Ēnpeisāiti ni massais kāigi {0} bōkstabans.',
  },
  validationMaxLength: {
    zero: 'Ēnpeisāiti ni daūgis kāigi {0} bōkstabans.',
    one: 'Ēnpeisāiti ni daūgis kāigi {0} bōkstaban.',
    other: 'Ēnpeisāiti ni daūgis kāigi {0} bōkstabans.',
  },
  validationRangeLength: {
    zero: 'Ēnpeisāiti wērtin, kawīda turri is {0} prei {1} bōkstabans.',
    one: 'Ēnpeisāiti wērtin, kawīda turri is {0} prei {1} bōkstaban.',
    other: 'Ēnpeisāiti wērtin, kawīda turri is {0} prei {1} bōkstabans.',
  },
  validationNumber: 'Ēnpeisāiti tikrōman nūmerin.',
  validationDigits: 'Ēnpeisāiti tēr cīfris.',
  validationEmail: 'Ēnpeisāiti tikrōman e-mail adresin.',
  validationUrl: 'Ēnpeisāiti tikrōman URL.',
  validationDate: 'Ēnpeisāiti tikrōman dātan.',
  validationDateIso: 'Ēnpeisāiti tikrōman dātan (ISO).',
  validationCreditcard: 'Ēnpeisāiti tikrōman kredīta kārtis nūmerin.',
  validationTel: 'Ēnpeisāiti tikrōman telefōnas nūmerin.',
  validationPattern: 'Ēnpeisāiti tikrōman wērtin.',
  validationValidate: 'Ēnpeisāiti tikrōman wērtin.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'aukstā mālā',
  bottom: 'semmā mālā',
  start: 'kairā mālā',
  end: 'tikrōmā mālā',
  topStart: 'aukstā kairā kampa',
  topEnd: 'aukstā tikrōmā kampa',
  bottomStart: 'semmā kairā kampa',
  bottomEnd: 'semmā tikrōmā kampa',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Uzwērt',
  moved: (position: { readonly x: number; readonly y: number }): string => `Pernests prei ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Nauns debīkumas: ${size.width} × ${size.height}`,
  resize: 'Pomaīnint debīkumu',
  // Logical edges named for left-to-right text (`start` is the left edge).
  resizeEdge: (edge: string): string => `Pomaīnint debīkumu (${EDGES[edge] ?? edge})`,
});
