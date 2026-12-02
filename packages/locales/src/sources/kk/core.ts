// Kazakh (Cyrillic script) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

const EDGES: Readonly<Record<string, string>> = {
  top: 'жоғарғы шеті',
  bottom: 'төменгі шеті',
  start: 'бас жағы',
  end: 'соңғы жағы',
  topStart: 'жоғарғы бас бұрышы',
  topEnd: 'жоғарғы соңғы бұрышы',
  bottomStart: 'төменгі бас бұрышы',
  bottomEnd: 'төменгі соңғы бұрышы',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Бұл өрісті толтыру міндетті.',
  validationMin: '{0} немесе одан үлкен мән енгізіңіз.',
  validationMax: '{0} немесе одан кіші мән енгізіңіз.',
  validationRange: '{0} және {1} аралығындағы мәнді енгізіңіз.',
  validationMinLength: 'Кемінде {0} таңба енгізіңіз.',
  validationMaxLength: 'Ең көбі {0} таңба енгізіңіз.',
  validationRangeLength: 'Кемінде {0}, ең көбі {1} таңба енгізіңіз.',
  validationNumber: 'Жарамды сан енгізіңіз.',
  validationDigits: 'Тек цифрларды енгізіңіз.',
  validationEmail: 'Жарамды электрондық пошта мекенжайын енгізіңіз.',
  validationUrl: 'Жарамды URL мекенжайын енгізіңіз.',
  validationDate: 'Жарамды күнді енгізіңіз.',
  validationDateIso: 'Жарамды күнді енгізіңіз (ISO).',
  validationCreditcard: 'Несие картасының жарамды нөмірін енгізіңіз.',
  validationTel: 'Жарамды телефон нөмірін енгізіңіз.',
  validationPattern: 'Дұрыс мән енгізіңіз.',
  validationValidate: 'Дұрыс мән енгізіңіз.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Жабу',
  moved: (position: { readonly x: number; readonly y: number }): string => `Жаңа орны: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Жаңа өлшемі: ${size.width} × ${size.height}`,
  resize: 'Өлшемін өзгерту',
  resizeEdge: (edge: string): string => `Өлшемін өзгерту (${EDGES[edge] ?? edge})`,
});
