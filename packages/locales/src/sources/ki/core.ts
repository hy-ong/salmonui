// Kikuyu (Gĩkũyũ) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Mwanya ũyũ no nginya ũiyũrio.',
  validationMin: 'Ndagũthaitha ĩkĩra mũigana ũrĩa ũiganaine na {0} kana ũkĩrĩte.',
  validationMax: 'Ndagũthaitha ĩkĩra mũigana ũrĩa ũiganaine na {0} kana ũrĩ mũnini.',
  validationRange: 'Ndagũthaitha ĩkĩra mũigana gatagatĩ ka {0} na {1}.',
  validationMinLength: 'Ndagũthaitha ĩkĩra ndemwa {0} kana makĩria.',
  validationMaxLength: 'Ndagũthaitha ndũgakĩrie ndemwa {0}.',
  validationRangeLength: 'Ndagũthaitha ĩkĩra ndemwa gatagatĩ ka {0} na {1}.',
  validationNumber: 'Ndagũthaitha ĩkĩra namba ĩrĩa yagĩrĩire.',
  validationDigits: 'Ndagũthaitha ĩkĩra namba ciiki.',
  validationEmail: 'Ndagũthaitha ĩkĩra ĩmeiri ĩrĩa yagĩrĩire.',
  validationUrl: 'Ndagũthaitha ĩkĩra URL ĩrĩa yagĩrĩire.',
  validationDate: 'Ndagũthaitha ĩkĩra tarehe ĩrĩa yagĩrĩire.',
  validationDateIso: 'Ndagũthaitha ĩkĩra tarehe ĩrĩa yagĩrĩire (ISO).',
  validationCreditcard: 'Ndagũthaitha ĩkĩra namba ya kadi ya thiirĩ ĩrĩa yagĩrĩire.',
  validationTel: 'Ndagũthaitha ĩkĩra namba ya thimũ ĩrĩa yagĩrĩire.',
  validationPattern: 'Ndagũthaitha ĩkĩra mũigana ũrĩa wagĩrĩire.',
  validationValidate: 'Ndagũthaitha ĩkĩra mũigana ũrĩa wagĩrĩire.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'rũtere rwa igũrũ',
  bottom: 'rũtere rwa thĩ',
  start: 'rũtere rwa ũmotho',
  end: 'rũtere rwa ũrĩo',
  topStart: 'kona ya igũrũ ya ũmotho',
  topEnd: 'kona ya igũrũ ya ũrĩo',
  bottomStart: 'kona ya thĩ ya ũmotho',
  bottomEnd: 'kona ya thĩ ya ũrĩo',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Hinga',
  moved: (position: { readonly x: number; readonly y: number }): string => `Handũ heru: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Ũnene mweru: ${size.width} × ${size.height}`,
  resize: 'Cenjia ũnene',
  resizeEdge: (edge: string): string => `Cenjia ũnene (${EDGES[edge] ?? edge})`,
});
