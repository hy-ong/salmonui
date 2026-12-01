// Haryanvi text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

// Names of the dialog edges in the resize handle label.
const EDGES: Readonly<Record<string, string>> = {
  top: 'ऊपर',
  bottom: 'तळै',
  start: 'सुरुआत',
  end: 'अंत',
  topStart: 'ऊपर, सुरुआत',
  topEnd: 'ऊपर, अंत',
  bottomStart: 'तळै, सुरुआत',
  bottomEnd: 'तळै, अंत',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'यो फील्ड भरणा जरूरी सै।',
  validationMin: '{0} या उसतै बड्डा मान भरो।',
  validationMax: '{0} या उसतै छोट्टा मान भरो।',
  validationRange: '{0} अर {1} के बीच का मान भरो।',
  validationMinLength: { other: 'कम तै कम {0} अक्षर भरो।' },
  validationMaxLength: { other: '{0} अक्षरां तै घणे ना भरो।' },
  validationRangeLength: { other: '{0} तै {1} अक्षरां के बीच का मान भरो।' },
  validationNumber: 'सही संख्या भरो।',
  validationDigits: 'बस अंक भरो।',
  validationEmail: 'सही ईमेल पता भरो।',
  validationUrl: 'सही URL भरो।',
  validationDate: 'सही तारीख भरो।',
  validationDateIso: 'सही तारीख (ISO) भरो।',
  validationCreditcard: 'सही क्रेडिट कार्ड नंबर भरो।',
  validationTel: 'सही फोन नंबर भरो।',
  validationPattern: 'ठीक मान भरो।',
  validationValidate: 'ठीक मान भरो।',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'बंद करो',
  moved: (position: { readonly x: number; readonly y: number }): string => `${position.x}, ${position.y} पै सरका दिया`,
  resized: (size: { readonly width: number; readonly height: number }): string => `साइज बदल कै ${size.width} × ${size.height} होग्या`,
  resize: 'साइज बदलो',
  resizeEdge: (edge: string): string => `साइज बदलो (${EDGES[edge] ?? edge})`,
});
