// Oromo (Qubee) text of the @salmonui/core families. The Data Grid and the
// Query Builder repeat the same messages.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Dirreen kun barbaachisaa dha.',
  validationMin: 'Maaloo gatii {0} ykn isaa ol ta’e galchi.',
  validationMax: 'Maaloo gatii {0} ykn isaa gadi ta’e galchi.',
  validationRange: 'Maaloo gatii {0} fi {1} gidduu jiru galchi.',
  validationMinLength: 'Maaloo yoo xiqqaate qubee {0} galchi.',
  validationMaxLength: 'Maaloo qubee {0} hin caalle galchi.',
  validationRangeLength: 'Maaloo gatii dheerinni isaa qubee {0} hanga {1} ta’e galchi.',
  validationNumber: 'Maaloo lakkoofsa sirrii galchi.',
  validationDigits: 'Maaloo dijiitii qofa galchi.',
  validationEmail: 'Maaloo teessoo imeelii sirrii galchi.',
  validationUrl: 'Maaloo URL sirrii galchi.',
  validationDate: 'Maaloo guyyaa sirrii galchi.',
  validationDateIso: 'Maaloo guyyaa sirrii (ISO) galchi.',
  validationCreditcard: 'Maaloo lakkoofsa kaardii liqii sirrii galchi.',
  validationTel: 'Maaloo lakkoofsa bilbilaa sirrii galchi.',
  validationPattern: 'Maaloo gatii sirrii galchi.',
  validationValidate: 'Maaloo gatii sirrii galchi.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'gubbaa',
  bottom: 'jala',
  start: 'jalqaba',
  end: 'dhuma',
  topStart: 'gubbaa, jalqaba',
  topEnd: 'gubbaa, dhuma',
  bottomStart: 'jala, jalqaba',
  bottomEnd: 'jala, dhuma',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Cufi',
  moved: (position: { readonly x: number; readonly y: number }): string => `Bakka haaraa: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Hamma haaraa: ${size.width} × ${size.height}`,
  resize: 'Hamma jijjiiri',
  resizeEdge: (edge: string): string => `Hamma jijjiiri (${EDGES[edge] ?? edge})`,
});
