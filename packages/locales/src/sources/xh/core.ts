// Xhosa text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Le ntsimi iyafuneka.',
  validationMin: 'Nceda ufake ixabiso elilingana okanye elingaphezulu kwe-{0}.',
  validationMax: 'Nceda ufake ixabiso elilingana okanye elingaphantsi kwe-{0}.',
  validationRange: 'Nceda ufake ixabiso eliphakathi kwe-{0} ne-{1}.',
  validationMinLength: 'Nceda ufake oonobumba, ubuncinane: {0}.',
  validationMaxLength: 'Nceda ufake oonobumba, ubuninzi: {0}.',
  validationRangeLength: 'Nceda ufake ixabiso elinoonobumba abaphakathi kwe-{0} ne-{1}.',
  validationNumber: 'Nceda ufake inani elisemthethweni.',
  validationDigits: 'Nceda ufake amanani kuphela.',
  validationEmail: 'Nceda ufake idilesi ye-imeyile esemthethweni.',
  validationUrl: 'Nceda ufake i-URL esemthethweni.',
  validationDate: 'Nceda ufake umhla osemthethweni.',
  validationDateIso: 'Nceda ufake umhla osemthethweni (ISO).',
  validationCreditcard: 'Nceda ufake inombolo yekhadi lamatyala esemthethweni.',
  validationTel: 'Nceda ufake inombolo yefowuni esemthethweni.',
  validationPattern: 'Nceda ufake ixabiso elichanekileyo.',
  validationValidate: 'Nceda ufake ixabiso elichanekileyo.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'phezulu',
  bottom: 'ezantsi',
  start: 'ekuqaleni',
  end: 'ekupheleni',
  topStart: 'phezulu, ekuqaleni',
  topEnd: 'phezulu, ekupheleni',
  bottomStart: 'ezantsi, ekuqaleni',
  bottomEnd: 'ezantsi, ekupheleni',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Vala',
  moved: (position: { readonly x: number; readonly y: number }): string => `Indawo entsha: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Ubungakanani obutsha: ${size.width} × ${size.height}`,
  resize: 'Tshintsha ubungakanani',
  resizeEdge: (edge: string): string => `Tshintsha ubungakanani (${EDGES[edge] ?? edge})`,
});
