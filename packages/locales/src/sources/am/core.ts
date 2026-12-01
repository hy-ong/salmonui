// Amharic text of the @salmonui/core families. The plural form "one"
// covers 0 and 1, so it keeps the number.

import type { LocalePack } from '../../locale-pack.js';

const EDGES: Readonly<Record<string, string>> = {
  top: 'ላይ',
  bottom: 'ታች',
  start: 'መጀመሪያ',
  end: 'መጨረሻ',
  topStart: 'ላይ፣ መጀመሪያ',
  topEnd: 'ላይ፣ መጨረሻ',
  bottomStart: 'ታች፣ መጀመሪያ',
  bottomEnd: 'ታች፣ መጨረሻ',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'ይህ መስክ መሞላት አለበት።',
  validationMin: 'እባክዎ ከ{0} የሚበልጥ ወይም እኩል የሆነ እሴት ያስገቡ።',
  validationMax: 'እባክዎ ከ{0} የሚያንስ ወይም እኩል የሆነ እሴት ያስገቡ።',
  validationRange: 'እባክዎ በ{0} እና በ{1} መካከል ያለ እሴት ያስገቡ።',
  validationMinLength: { one: 'እባክዎ ቢያንስ {0} ቁምፊ ያስገቡ።', other: 'እባክዎ ቢያንስ {0} ቁምፊዎች ያስገቡ።' },
  validationMaxLength: { one: 'እባክዎ ቢበዛ {0} ቁምፊ ያስገቡ።', other: 'እባክዎ ቢበዛ {0} ቁምፊዎች ያስገቡ።' },
  validationRangeLength: { one: 'እባክዎ ከ{0} እስከ {1} ቁምፊ ያለው እሴት ያስገቡ።', other: 'እባክዎ ከ{0} እስከ {1} ቁምፊዎች ያሉት እሴት ያስገቡ።' },
  validationNumber: 'እባክዎ ትክክለኛ ቁጥር ያስገቡ።',
  validationDigits: 'እባክዎ አሃዞችን ብቻ ያስገቡ።',
  validationEmail: 'እባክዎ ትክክለኛ የኢሜይል አድራሻ ያስገቡ።',
  validationUrl: 'እባክዎ ትክክለኛ URL ያስገቡ።',
  validationDate: 'እባክዎ ትክክለኛ ቀን ያስገቡ።',
  validationDateIso: 'እባክዎ ትክክለኛ ቀን (ISO) ያስገቡ።',
  validationCreditcard: 'እባክዎ ትክክለኛ የክሬዲት ካርድ ቁጥር ያስገቡ።',
  validationTel: 'እባክዎ ትክክለኛ የስልክ ቁጥር ያስገቡ።',
  validationPattern: 'እባክዎ ትክክለኛ እሴት ያስገቡ።',
  validationValidate: 'እባክዎ ትክክለኛ እሴት ያስገቡ።',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'ዝጋ',
  moved: (position: { readonly x: number; readonly y: number }): string => `ወደ ${position.x}፣ ${position.y} ተወስዷል`,
  resized: (size: { readonly width: number; readonly height: number }): string => `መጠኑ ወደ ${size.width} በ${size.height} ተቀይሯል`,
  resize: 'መጠን ቀይር',
  resizeEdge: (edge: string): string => `መጠን ቀይር (${EDGES[edge] ?? edge})`,
});
