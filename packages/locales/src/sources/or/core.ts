// Odia text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'ଏହି ଫିଲ୍ଡ ପୂରଣ କରିବା ଆବଶ୍ୟକ।',
  validationMin: 'ମୂଲ୍ୟ ଅତି କମରେ {0} ହେବା ଆବଶ୍ୟକ।',
  validationMax: 'ମୂଲ୍ୟ ଅତି ବେଶୀରେ {0} ହୋଇପାରିବ।',
  validationRange: '{0} ଏବଂ {1} ମଧ୍ୟରେ ଏକ ମୂଲ୍ୟ ଲେଖନ୍ତୁ।',
  validationMinLength: 'ଅତି କମରେ {0}ଟି ଅକ୍ଷର ଲେଖନ୍ତୁ।',
  validationMaxLength: 'ଅତି ବେଶୀରେ {0}ଟି ଅକ୍ଷର ଲେଖନ୍ତୁ।',
  validationRangeLength: '{0} – {1}ଟି ଅକ୍ଷର ଲେଖନ୍ତୁ।',
  validationNumber: 'ଏକ ବୈଧ ସଂଖ୍ୟା ଲେଖନ୍ତୁ।',
  validationDigits: 'କେବଳ ଅଙ୍କ ଲେଖନ୍ତୁ।',
  validationEmail: 'ଏକ ବୈଧ ଇମେଲ୍ ଠିକଣା ଲେଖନ୍ତୁ।',
  validationUrl: 'ଏକ ବୈଧ URL ଲେଖନ୍ତୁ।',
  validationDate: 'ଏକ ବୈଧ ତାରିଖ ଲେଖନ୍ତୁ।',
  validationDateIso: 'ଏକ ବୈଧ ତାରିଖ (ISO) ଲେଖନ୍ତୁ।',
  validationCreditcard: 'ଏକ ବୈଧ କ୍ରେଡିଟ୍ କାର୍ଡ ନମ୍ବର ଲେଖନ୍ତୁ।',
  validationTel: 'ଏକ ବୈଧ ଫୋନ୍ ନମ୍ବର ଲେଖନ୍ତୁ।',
  validationPattern: 'ଏକ ସଠିକ୍ ମୂଲ୍ୟ ଲେଖନ୍ତୁ।',
  validationValidate: 'ଏକ ସଠିକ୍ ମୂଲ୍ୟ ଲେଖନ୍ତୁ।',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'ଉପର',
  bottom: 'ତଳ',
  start: 'ଆରମ୍ଭ',
  end: 'ଶେଷ',
  topStart: 'ଉପର, ଆରମ୍ଭ',
  topEnd: 'ଉପର, ଶେଷ',
  bottomStart: 'ତଳ, ଆରମ୍ଭ',
  bottomEnd: 'ତଳ, ଶେଷ',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'ବନ୍ଦ କରନ୍ତୁ',
  moved: (position: { readonly x: number; readonly y: number }): string => `ଘୁଞ୍ଚାଯାଇଛି, ନୂଆ ସ୍ଥାନ: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `ଆକାର ବଦଳାଯାଇଛି: ${size.width} × ${size.height}`,
  resize: 'ଆକାର ବଦଳାନ୍ତୁ',
  resizeEdge: (edge: string): string => `ଆକାର ବଦଳାନ୍ତୁ (${EDGES[edge] ?? edge})`,
});
