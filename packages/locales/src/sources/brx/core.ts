// Bodo text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'सायनि सेरथा',
  bottom: 'गाहायनि सेरथा',
  start: 'आगसिनि सेरथा',
  end: 'आगदानि सेरथा',
  topStart: 'सायनि आगसि खोना',
  topEnd: 'सायनि आगदा खोना',
  bottomStart: 'गाहायनि आगसि खोना',
  bottomEnd: 'गाहायनि आगदा खोना',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'बे फिल्डआ नांगौ।',
  validationMin: 'अननानै बे बेसेन एबा बेनिख्रुइ गेदेर बेसेन लिरहो: {0}।',
  validationMax: 'अननानै बे बेसेन एबा बेनिख्रुइ फिसा बेसेन लिरहो: {0}।',
  validationRange: 'अननानै बे सीमानि गेजेराव थानाय बेसेन लिरहो: {0} – {1}।',
  validationMinLength: 'अननानै खमसेयावबो {0} हांखो लिरहो।',
  validationMaxLength: 'अननानै {0} हांखोसिम लिरहो।',
  validationRangeLength: 'अननानै {0} – {1} हांखोनि बेसेन लिरहो।',
  validationNumber: 'अननानै थार अनजिमा लिरहो।',
  validationDigits: 'अननानै सिर्फ अनजिमा हांखो लिरहो।',
  validationEmail: 'अननानै थार इमेल ठिकाना लिरहो।',
  validationUrl: 'अननानै थार URL लिरहो।',
  validationDate: 'अननानै थार तारिख लिरहो।',
  validationDateIso: 'अननानै थार तारिख (ISO) लिरहो।',
  validationCreditcard: 'अननानै थार क्रेडिट कार्ड नम्बर लिरहो।',
  validationTel: 'अननानै थार फोन नम्बर लिरहो।',
  validationPattern: 'अननानै थार बेसेन लिरहो।',
  validationValidate: 'अननानै थार बेसेन लिरहो।',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'बन्द खालाम',
  moved: (position: { readonly x: number; readonly y: number }): string => `गोदान जायगा: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `गोदान महर: ${size.width} × ${size.height}`,
  resize: 'महर सोलाय',
  resizeEdge: (edge: string): string => `महर सोलाय (${EDGES[edge] ?? edge})`,
});
