// Tigrinya text of the @salmonui/core families: the shared form field
// validation messages and the dialog core. The plural form "one" covers 0
// and 1, so it keeps the number.

import type { LocalePack } from '../../locale-pack.js';

/** Validation messages of every form field; `{0}` / `{1}` are the rule arguments. */
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'እዚ ዓውዲ እዚ ክምላእ ኣለዎ።',
  validationMin: 'በጃኹም ካብ {0} ዝዓቢ ወይ ማዕረኡ ዝኾነ ዋጋ ኣእትዉ።',
  validationMax: 'በጃኹም ካብ {0} ዝንእስ ወይ ማዕረኡ ዝኾነ ዋጋ ኣእትዉ።',
  validationRange: 'በጃኹም ኣብ መንጎ {0}ን {1}ን ዘሎ ዋጋ ኣእትዉ።',
  validationMinLength: { one: 'በጃኹም እንተወሓደ {0} ፊደል ኣእትዉ።', other: 'በጃኹም እንተወሓደ {0} ፊደላት ኣእትዉ።' },
  validationMaxLength: { one: 'በጃኹም ካብ {0} ፊደል ዘይበዝሕ ኣእትዉ።', other: 'በጃኹም ካብ {0} ፊደላት ዘይበዝሕ ኣእትዉ።' },
  validationRangeLength: { one: 'በጃኹም ንውሓቱ ካብ {0} ክሳብ {1} ፊደል ዝኾነ ዋጋ ኣእትዉ።', other: 'በጃኹም ንውሓቱ ካብ {0} ክሳብ {1} ፊደላት ዝኾነ ዋጋ ኣእትዉ።' },
  validationNumber: 'በጃኹም ቅኑዕ ቁጽሪ ኣእትዉ።',
  validationDigits: 'በጃኹም ኣሃዛት ጥራይ ኣእትዉ።',
  validationEmail: 'በጃኹም ቅኑዕ ኣድራሻ ኢመይል ኣእትዉ።',
  validationUrl: 'በጃኹም ቅኑዕ URL ኣእትዉ።',
  validationDate: 'በጃኹም ቅኑዕ ዕለት ኣእትዉ።',
  validationDateIso: 'በጃኹም ቅኑዕ ዕለት (ISO) ኣእትዉ።',
  validationCreditcard: 'በጃኹም ቅኑዕ ቁጽሪ ክረዲት ካርድ ኣእትዉ።',
  validationTel: 'በጃኹም ቅኑዕ ቁጽሪ ተሌፎን ኣእትዉ።',
  validationPattern: 'በጃኹም ትኽክለኛ ዋጋ ኣእትዉ።',
  validationValidate: 'በጃኹም ትኽክለኛ ዋጋ ኣእትዉ።',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'ላዕለዋይ ወሰን',
  bottom: 'ታሕተዋይ ወሰን',
  start: 'ጸጋማይ ወሰን',
  end: 'የማናይ ወሰን',
  topStart: 'ላዕለዋይ ጸጋማይ ኩርናዕ',
  topEnd: 'ላዕለዋይ የማናይ ኩርናዕ',
  bottomStart: 'ታሕተዋይ ጸጋማይ ኩርናዕ',
  bottomEnd: 'ታሕተዋይ የማናይ ኩርናዕ',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'ምዕጻው',
  moved: (position: { readonly x: number; readonly y: number }): string => `ናብ ${position.x}፣ ${position.y} ተሰጋጊሩ`,
  resized: (size: { readonly width: number; readonly height: number }): string => `ዓቐኑ ናብ ${size.width} × ${size.height} ተቐይሩ`,
  resize: 'ዓቐን ምቕያር',
  resizeEdge: (edge: string): string => `ዓቐን ምቕያር (${EDGES[edge] ?? edge})`,
});
