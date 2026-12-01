// Estonian text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'See väli on kohustuslik.',
  validationMin: 'Sisestage väärtus, mis on suurem kui {0} või sellega võrdne.',
  validationMax: 'Sisestage väärtus, mis on väiksem kui {0} või sellega võrdne.',
  validationRange: 'Sisestage väärtus vahemikus {0} kuni {1}.',
  validationMinLength: { one: 'Sisestage vähemalt {0} märk.', other: 'Sisestage vähemalt {0} märki.' },
  validationMaxLength: { one: 'Sisestage kõige rohkem {0} märk.', other: 'Sisestage kõige rohkem {0} märki.' },
  validationRangeLength: { one: 'Sisestage {0} kuni {1} märk.', other: 'Sisestage {0} kuni {1} märki.' },
  validationNumber: 'Sisestage sobiv arv.',
  validationDigits: 'Sisestage ainult numbreid.',
  validationEmail: 'Sisestage kehtiv meiliaadress.',
  validationUrl: 'Sisestage kehtiv URL.',
  validationDate: 'Sisestage kehtiv kuupäev.',
  validationDateIso: 'Sisestage kehtiv kuupäev (ISO).',
  validationCreditcard: 'Sisestage kehtiv krediitkaardi number.',
  validationTel: 'Sisestage kehtiv telefoninumber.',
  validationPattern: 'Sisestage õige väärtus.',
  validationValidate: 'Sisestage õige väärtus.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'ülemine serv',
  bottom: 'alumine serv',
  start: 'algusserv',
  end: 'lõpuserv',
  topStart: 'ülemine algusnurk',
  topEnd: 'ülemine lõpunurk',
  bottomStart: 'alumine algusnurk',
  bottomEnd: 'alumine lõpunurk',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Sule',
  moved: (position: { readonly x: number; readonly y: number }): string => `Uus asukoht: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Uus suurus: ${size.width} × ${size.height}`,
  resize: 'Muuda suurust',
  resizeEdge: (edge: string): string => `Muuda suurust (${EDGES[edge] ?? edge})`,
});
