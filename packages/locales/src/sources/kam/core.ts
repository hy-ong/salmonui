// Kamba (Kikamba) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Kĩlungu kĩĩ nĩ kya vata.',
  validationMin: 'Ĩkĩa thamani ya {0} kana ĩnene kwĩ yo.',
  validationMax: 'Ĩkĩa thamani ya {0} kana ĩnini kwĩ yo.',
  validationRange: 'Ĩkĩa thamani kuma {0} nginya {1}.',
  validationMinLength: 'Ĩkĩa nduta {0} kana mbingĩ.',
  validationMaxLength: 'Ndũkaĩkĩe nduta mbingĩ kwĩ {0}.',
  validationRangeLength: 'Ĩkĩa nduta kuma {0} nginya {1}.',
  validationNumber: 'Ĩkĩa namba yĩ nzeo.',
  validationDigits: 'Ĩkĩa namba (0–9) syoka, ti nduta ingĩ.',
  validationEmail: 'Ĩkĩa imeli yĩ nzeo.',
  validationUrl: 'Ĩkĩa URL yĩ nzeo.',
  validationDate: 'Ĩkĩa mũthenya ũĩ mũseo.',
  validationDateIso: 'Ĩkĩa mũthenya ũĩ mũseo (ISO).',
  validationCreditcard: 'Ĩkĩa namba ya kadi ya kũkopa yĩ nzeo.',
  validationTel: 'Ĩkĩa namba ya simu yĩ nzeo.',
  validationPattern: 'Ĩkĩa thamani yĩ nzeo.',
  validationValidate: 'Ĩkĩa thamani yĩ nzeo.',
});

// The edge names of `resizeEdge`.
const EDGES: Readonly<Record<string, string>> = {
  top: 'ũtee wa ĩulu',
  bottom: 'ũtee wa ĩsi',
  start: 'ũtee wa kwambĩĩa',
  end: 'ũtee wa mũthya',
  topStart: 'kona ya ĩulu, kwambĩĩa',
  topEnd: 'kona ya ĩulu, mũthya',
  bottomStart: 'kona ya ĩsi, kwambĩĩa',
  bottomEnd: 'kona ya ĩsi, mũthya',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Vinga',
  moved: (position: { readonly x: number; readonly y: number }): string => `Yathamwa vaa: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Ũnene mweũ: ${size.width} × ${size.height}`,
  resize: 'Alyũla ũnene',
  resizeEdge: (edge: string): string => `Alyũla ũnene (${EDGES[edge] ?? edge})`,
});
