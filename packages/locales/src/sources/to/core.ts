// Tongan text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'ʻOku fiemaʻu ʻa e feituʻu ko ʻeni.',
  validationMin: 'Kātaki ʻo fakahū ha mahuʻinga ʻoku lahi ange pe tatau mo e {0}.',
  validationMax: 'Kātaki ʻo fakahū ha mahuʻinga ʻoku siʻi ange pe tatau mo e {0}.',
  validationRange: 'Kātaki ʻo fakahū ha mahuʻinga ʻi he vahaʻa ʻo e {0} mo e {1}.',
  validationMinLength: 'Kātaki ʻo fakahū ha mataʻitohi ʻe {0} pe lahi ange.',
  validationMaxLength: 'Kātaki ʻo fakahū ha mataʻitohi ʻe {0} pe siʻi ange.',
  validationRangeLength: 'Kātaki ʻo fakahū ha mahuʻinga ʻoku lōloa ʻi he vahaʻa ʻo e {0} mo e {1} mataʻitohi.',
  validationNumber: 'Kātaki ʻo fakahū ha fika totonu.',
  validationDigits: 'Kātaki ʻo fakahū pē ha ngaahi fika.',
  validationEmail: 'Kātaki ʻo fakahū ha tuʻasila ʻīmeili totonu.',
  validationUrl: 'Kātaki ʻo fakahū ha URL totonu.',
  validationDate: 'Kātaki ʻo fakahū ha ʻaho totonu.',
  validationDateIso: 'Kātaki ʻo fakahū ha ʻaho totonu (ISO).',
  validationCreditcard: 'Kātaki ʻo fakahū ha fika kaati moʻua totonu.',
  validationTel: 'Kātaki ʻo fakahū ha fika telefoni totonu.',
  validationPattern: 'Kātaki ʻo fakahū ha mahuʻinga totonu.',
  validationValidate: 'Kātaki ʻo fakahū ha mahuʻinga totonu.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'ʻolunga',
  bottom: 'lalo',
  start: 'toʻohema',
  end: 'toʻomataʻu',
  topStart: 'ʻolunga toʻohema',
  topEnd: 'ʻolunga toʻomataʻu',
  bottomStart: 'lalo toʻohema',
  bottomEnd: 'lalo toʻomataʻu',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Tāpuni',
  moved: (position: { readonly x: number; readonly y: number }): string => `Kuo hiki ki he ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Lahi foʻou: ${size.width} x ${size.height}`,
  resize: 'Liliu ʻa e lahi',
  resizeEdge: (edge: string): string => `Liliu ʻa e lahi (${EDGES[edge] ?? edge})`,
});
