// Kuvi (Odia script) text of the @salmonui/core families.
// Transcribed word by word from the Latin-script kxv pack.
import type { LocalePack } from '../../locale-pack.js';

// "start" and "end" are logical edges: Kuvi in Odia script is left to right.
const EDGES: Readonly<Record<string, string>> = {
  top: 'ଉପର ଧାର',
  bottom: 'ତଲ ଧାର',
  start: 'ବାମ ଧାର',
  end: 'ଡାହାନ ଧାର',
  topStart: 'ଉପର ବାମ କୋଣ',
  topEnd: 'ଉପର ଡାହାନ କୋଣ',
  bottomStart: 'ତଲ ବାମ କୋଣ',
  bottomEnd: 'ତଲ ଡାହାନ କୋଣ',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'ଈ କ୍ଷେତ୍ରା ଜରୁରୀ.',
  validationMin: 'ଦୟାକରି ମୁଲ୍ଯା ଲେଖା କିମୁ: ନ୍ଯୁନ୍ତମ {0}.',
  validationMax: 'ଦୟାକରି ମୁଲ୍ଯା ଲେଖା କିମୁ: ଅଧିକତମ {0}.',
  validationRange: 'ଦୟାକରି ମୁଲ୍ଯା ଲେଖା କିମୁ: {0} – {1}.',
  validationMinLength: 'ଦୟାକରି ନ୍ଯୁନ୍ତମ {0} ଅଖ୍ଯର ଲେଖା କିମୁ.',
  validationMaxLength: 'ଦୟାକରି ଅଧିକତମ {0} ଅଖ୍ଯର ଲେଖା କିମୁ.',
  validationRangeLength: 'ଦୟାକରି {0} – {1} ଅଖ୍ଯର ଲେଖା କିମୁ.',
  validationNumber: 'ଦୟାକରି ସଠିକ ସଙ୍ଖ୍ଯା ଲେଖା କିମୁ.',
  validationDigits: 'ଦୟାକରି କେବଲ ଅଙ୍କ ଲେଖା କିମୁ.',
  validationEmail: 'ଦୟାକରି ସଠିକ ଇମେଲ ଠିକନା ଲେଖା କିମୁ.',
  validationUrl: 'ଦୟାକରି ସଠିକ URL ଲେଖା କିମୁ.',
  validationDate: 'ଦୟାକରି ସଠିକ ତାରିଖ ଲେଖା କିମୁ.',
  validationDateIso: 'ଦୟାକରି ସଠିକ ତାରିଖ (ISO) ଲେଖା କିମୁ.',
  validationCreditcard: 'ଦୟାକରି ସଠିକ କ୍ରେଡିଟ କାର୍ଡ ସଙ୍ଖ୍ଯା ଲେଖା କିମୁ.',
  validationTel: 'ଦୟାକରି ସଠିକ ଫୋନ ସଙ୍ଖ୍ଯା ଲେଖା କିମୁ.',
  validationPattern: 'ଦୟାକରି ସଠିକ ମୁଲ୍ଯା ଲେଖା କିମୁ.',
  validationValidate: 'ଦୟାକରି ସଠିକ ମୁଲ୍ଯା ଲେଖା କିମୁ.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'ବନ୍ଦ କିମୁ',
  moved: (position: { readonly x: number; readonly y: number }): string => `ନୁଆ ସ୍ଥାନ: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `ନୁଆ ଆକାର: ${size.width} × ${size.height}`,
  resize: 'ଆକାର ବଦଲ କିମୁ',
  resizeEdge: (edge: string): string => `ଆକାର ବଦଲ କିମୁ (${EDGES[edge] ?? edge})`,
});
