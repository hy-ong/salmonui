// Gujarati text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'આ ફીલ્ડ જરૂરી છે.',
  validationMin: 'કૃપા કરીને {0} અથવા તેથી વધુ મૂલ્ય દાખલ કરો.',
  validationMax: 'કૃપા કરીને {0} અથવા તેથી ઓછું મૂલ્ય દાખલ કરો.',
  validationRange: 'કૃપા કરીને {0} થી {1} સુધીનું મૂલ્ય દાખલ કરો.',
  validationMinLength: { one: 'કૃપા કરીને ઓછામાં ઓછો {0} અક્ષર દાખલ કરો.', other: 'કૃપા કરીને ઓછામાં ઓછા {0} અક્ષરો દાખલ કરો.' },
  validationMaxLength: { one: 'કૃપા કરીને વધુમાં વધુ {0} અક્ષર દાખલ કરો.', other: 'કૃપા કરીને વધુમાં વધુ {0} અક્ષરો દાખલ કરો.' },
  validationRangeLength: 'કૃપા કરીને {0} થી {1} અક્ષર લાંબું મૂલ્ય દાખલ કરો.',
  validationNumber: 'કૃપા કરીને માન્ય સંખ્યા દાખલ કરો.',
  validationDigits: 'કૃપા કરીને માત્ર અંકો દાખલ કરો.',
  validationEmail: 'કૃપા કરીને માન્ય ઇમેઇલ સરનામું દાખલ કરો.',
  validationUrl: 'કૃપા કરીને માન્ય URL દાખલ કરો.',
  validationDate: 'કૃપા કરીને માન્ય તારીખ દાખલ કરો.',
  validationDateIso: 'કૃપા કરીને માન્ય તારીખ (ISO) દાખલ કરો.',
  validationCreditcard: 'કૃપા કરીને માન્ય ક્રેડિટ કાર્ડ નંબર દાખલ કરો.',
  validationTel: 'કૃપા કરીને માન્ય ફોન નંબર દાખલ કરો.',
  validationPattern: 'કૃપા કરીને સાચું મૂલ્ય દાખલ કરો.',
  validationValidate: 'કૃપા કરીને સાચું મૂલ્ય દાખલ કરો.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'ઉપરની ધાર',
  bottom: 'નીચેની ધાર',
  start: 'ડાબી ધાર',
  end: 'જમણી ધાર',
  topStart: 'ઉપરનો ડાબો ખૂણો',
  topEnd: 'ઉપરનો જમણો ખૂણો',
  bottomStart: 'નીચેનો ડાબો ખૂણો',
  bottomEnd: 'નીચેનો જમણો ખૂણો',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'બંધ કરો',
  moved: (position: { readonly x: number; readonly y: number }): string => `નવું સ્થાન: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `નવું કદ: ${size.width} × ${size.height}`,
  resize: 'કદ બદલો',
  resizeEdge: (edge: string): string => `કદ બદલો (${EDGES[edge] ?? edge})`,
});
