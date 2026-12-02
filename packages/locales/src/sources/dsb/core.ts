// Lower Sorbian text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Toś to pólo jo trjebne.',
  validationMin: 'Zapódajśo gódnotu, kótaraž jo wětša ako {0} abo rowna.',
  validationMax: 'Zapódajśo gódnotu, kótaraž jo mjeńša ako {0} abo rowna.',
  validationRange: 'Zapódajśo gódnotu mjazy {0} a {1}.',
  validationMinLength: { one: 'Zapódajśo nanejmjenjej {0} znamuško.', two: 'Zapódajśo nanejmjenjej {0} znamušce.', few: 'Zapódajśo nanejmjenjej {0} znamuška.', other: 'Zapódajśo nanejmjenjej {0} znamuškow.' },
  validationMaxLength: { one: 'Zapódajśo maksimalnje {0} znamuško.', two: 'Zapódajśo maksimalnje {0} znamušce.', few: 'Zapódajśo maksimalnje {0} znamuška.', other: 'Zapódajśo maksimalnje {0} znamuškow.' },
  validationRangeLength: { one: 'Zapódajśo gódnotu z dłujkosću wót {0} do {1} znamuška.', two: 'Zapódajśo gódnotu z dłujkosću wót {0} do {1} znamuškowu.', few: 'Zapódajśo gódnotu z dłujkosću wót {0} do {1} znamuškow.', other: 'Zapódajśo gódnotu z dłujkosću wót {0} do {1} znamuškow.' },
  validationNumber: 'Zapódajśo płaśiwu licbu.',
  validationDigits: 'Zapódajśo jano cyfry.',
  validationEmail: 'Zapódajśo płaśiwu e-mailowu adresu.',
  validationUrl: 'Zapódajśo płaśiwy URL.',
  validationDate: 'Zapódajśo płaśiwy datum.',
  validationDateIso: 'Zapódajśo płaśiwy datum (ISO).',
  validationCreditcard: 'Zapódajśo płaśiwy numer kreditoweje kórty.',
  validationTel: 'Zapódajśo płaśiwy telefonowy numer.',
  validationPattern: 'Zapódajśo korektnu gódnotu.',
  validationValidate: 'Zapódajśo korektnu gódnotu.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'górjejce',
  bottom: 'dołojce',
  start: 'zachopjeńk',
  end: 'kóńc',
  topStart: 'górjejce, zachopjeńk',
  topEnd: 'górjejce, kóńc',
  bottomStart: 'dołojce, zachopjeńk',
  bottomEnd: 'dołojce, kóńc',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Zacyniś',
  moved: (position: { readonly x: number; readonly y: number }): string => `Nowa pozicija: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Nowa wjelikosć: ${size.width} × ${size.height}`,
  resize: 'Wjelikosć změniś',
  resizeEdge: (edge: string): string => `Wjelikosć změniś (${EDGES[edge] ?? edge})`,
});
