// Igbo text of the @salmonui/core families: the shared form field validation
// messages and the dialog core (Dialog, AlertDialog, Drawer).

import type { LocalePack } from '../../locale-pack.js';

/** Validation messages of every form field; `{0}` / `{1}` are the rule arguments. */
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'A ga-ejupụtarịrị oghere a.',
  validationMin: 'Biko tinye uru hà nhata na {0} ma ọ bụ karịa ya.',
  validationMax: 'Biko tinye uru hà nhata na {0} ma ọ bụ nke na-erughị ya.',
  validationRange: 'Biko tinye uru dị n’etiti {0} na {1}.',
  validationMinLength: 'Biko tinye opekata mpe mkpụrụ edemede {0}.',
  validationMaxLength: 'Biko etinyela ihe karịrị mkpụrụ edemede {0}.',
  validationRangeLength: 'Biko tinye uru nwere mkpụrụ edemede dị n’etiti {0} na {1}.',
  validationNumber: 'Biko tinye nọmba ziri ezi.',
  validationDigits: 'Biko tinye naanị ọnụọgụ 0 ruo 9.',
  validationEmail: 'Biko tinye adreesị email ziri ezi.',
  validationUrl: 'Biko tinye URL ziri ezi.',
  validationDate: 'Biko tinye ụbọchị ziri ezi.',
  validationDateIso: 'Biko tinye ụbọchị ziri ezi (ISO).',
  validationCreditcard: 'Biko tinye nọmba kaadị kredit ziri ezi.',
  validationTel: 'Biko tinye nọmba ekwentị ziri ezi.',
  validationPattern: 'Biko tinye uru ziri ezi.',
  validationValidate: 'Biko tinye uru ziri ezi.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Mechie',
  moved: (position: { readonly x: number; readonly y: number }): string => `E bugharịala ya na ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `A gbanweela nha ya ka ọ bụrụ ${size.width} × ${size.height}`,
  resize: 'Gbanwee nha',
  // Logical edges named for left-to-right text (`start` is the left edge).
  resizeEdge: (edge: string): string => `Gbanwee nha (${EDGES[edge] ?? edge})`,
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'n’elu',
  bottom: 'n’ala',
  start: 'n’aka ekpe',
  end: 'n’aka nri',
  topStart: 'n’elu, n’aka ekpe',
  topEnd: 'n’elu, n’aka nri',
  bottomStart: 'n’ala, n’aka ekpe',
  bottomEnd: 'n’ala, n’aka nri',
};
