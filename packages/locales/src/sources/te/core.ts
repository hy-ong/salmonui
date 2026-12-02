// Telugu text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'పై అంచు',
  bottom: 'కింది అంచు',
  start: 'ఎడమ అంచు',
  end: 'కుడి అంచు',
  topStart: 'పై ఎడమ మూల',
  topEnd: 'పై కుడి మూల',
  bottomStart: 'కింది ఎడమ మూల',
  bottomEnd: 'కింది కుడి మూల',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'ఈ ఫీల్డ్ తప్పనిసరి.',
  validationMin: 'దయచేసి {0} లేదా అంతకంటే ఎక్కువ విలువను నమోదు చేయండి.',
  validationMax: 'దయచేసి {0} లేదా అంతకంటే తక్కువ విలువను నమోదు చేయండి.',
  validationRange: 'దయచేసి {0} – {1} పరిధిలోని విలువను నమోదు చేయండి.',
  validationMinLength: { one: 'దయచేసి కనీసం {0} అక్షరాన్ని నమోదు చేయండి.', other: 'దయచేసి కనీసం {0} అక్షరాలను నమోదు చేయండి.' },
  validationMaxLength: { one: 'దయచేసి {0} అక్షరానికి మించకుండా నమోదు చేయండి.', other: 'దయచేసి {0} అక్షరాలకు మించకుండా నమోదు చేయండి.' },
  validationRangeLength: 'దయచేసి అనుమతించిన పొడవు గల విలువను నమోదు చేయండి. అక్షరాల సంఖ్య: {0} – {1}.',
  validationNumber: 'దయచేసి చెల్లుబాటు అయ్యే సంఖ్యను నమోదు చేయండి.',
  validationDigits: 'దయచేసి అంకెలను మాత్రమే నమోదు చేయండి.',
  validationEmail: 'దయచేసి చెల్లుబాటు అయ్యే ఈమెయిల్ చిరునామాను నమోదు చేయండి.',
  validationUrl: 'దయచేసి చెల్లుబాటు అయ్యే URLను నమోదు చేయండి.',
  validationDate: 'దయచేసి చెల్లుబాటు అయ్యే తేదీని నమోదు చేయండి.',
  validationDateIso: 'దయచేసి చెల్లుబాటు అయ్యే తేదీని నమోదు చేయండి (ISO).',
  validationCreditcard: 'దయచేసి చెల్లుబాటు అయ్యే క్రెడిట్ కార్డ్ నంబర్‌ను నమోదు చేయండి.',
  validationTel: 'దయచేసి చెల్లుబాటు అయ్యే ఫోన్ నంబర్‌ను నమోదు చేయండి.',
  validationPattern: 'దయచేసి సరైన విలువను నమోదు చేయండి.',
  validationValidate: 'దయచేసి సరైన విలువను నమోదు చేయండి.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'మూసివేయండి',
  moved: (position: { readonly x: number; readonly y: number }): string => `కొత్త స్థానం: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `కొత్త పరిమాణం: ${size.width} × ${size.height}`,
  resize: 'పరిమాణం మార్చండి',
  resizeEdge: (edge: string): string => `పరిమాణం మార్చండి (${EDGES[edge] ?? edge})`,
});
