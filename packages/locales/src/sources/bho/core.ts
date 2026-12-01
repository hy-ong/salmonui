// Bhojpuri text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

// Names of the dialog edges in the resize handle label.
const EDGES: Readonly<Record<string, string>> = {
  top: 'ऊपर',
  bottom: 'नीचे',
  start: 'सुरुआत',
  end: 'अंत',
  topStart: 'ऊपर, सुरुआत',
  topEnd: 'ऊपर, अंत',
  bottomStart: 'नीचे, सुरुआत',
  bottomEnd: 'नीचे, अंत',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'ई फील्ड भरल जरूरी बा।',
  validationMin: 'कृपया {0} भा ओकरा से बड़ मान डालीं।',
  validationMax: 'कृपया {0} भा ओकरा से छोट मान डालीं।',
  validationRange: 'कृपया {0} आ {1} के बीच के मान डालीं।',
  validationMinLength: { one: 'कृपया कम से कम {0} अक्षर डालीं।', other: 'कृपया कम से कम {0} अक्षर डालीं।' },
  validationMaxLength: { one: 'कृपया {0} अक्षर से बेसी मत डालीं।', other: 'कृपया {0} अक्षर से बेसी मत डालीं।' },
  validationRangeLength: { one: 'कृपया {0} से {1} अक्षर के बीच के मान डालीं।', other: 'कृपया {0} से {1} अक्षर के बीच के मान डालीं।' },
  validationNumber: 'कृपया सही संख्या डालीं।',
  validationDigits: 'कृपया सिरिफ अंक डालीं।',
  validationEmail: 'कृपया सही ईमेल पता डालीं।',
  validationUrl: 'कृपया सही URL डालीं।',
  validationDate: 'कृपया सही तारीख डालीं।',
  validationDateIso: 'कृपया सही तारीख (ISO) डालीं।',
  validationCreditcard: 'कृपया सही क्रेडिट कार्ड नंबर डालीं।',
  validationTel: 'कृपया सही फोन नंबर डालीं।',
  validationPattern: 'कृपया ठीक मान डालीं।',
  validationValidate: 'कृपया ठीक मान डालीं।',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'बंद करीं',
  moved: (position: { readonly x: number; readonly y: number }): string => `${position.x}, ${position.y} पर खिसकावल गइल`,
  resized: (size: { readonly width: number; readonly height: number }): string => `साइज बदल के ${size.width} × ${size.height} भइल`,
  resize: 'साइज बदलीं',
  resizeEdge: (edge: string): string => `साइज बदलीं (${EDGES[edge] ?? edge})`,
});
