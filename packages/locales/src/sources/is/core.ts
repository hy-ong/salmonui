// Icelandic text of the @salmonui/core families: the shared form field
// validation messages and the dialog core (Dialog, AlertDialog, Drawer).

import type { LocalePack } from '../../locale-pack.js';

/** Validation messages of every form field; `{0}` / `{1}` are the rule arguments. */
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Fylla þarf út þennan reit.',
  validationMin: 'Sláðu inn gildi sem er {0} eða hærra.',
  validationMax: 'Sláðu inn gildi sem er {0} eða lægra.',
  validationRange: 'Sláðu inn gildi á bilinu {0} til {1}.',
  validationMinLength: { one: 'Sláðu inn að minnsta kosti {0} staf.', other: 'Sláðu inn að minnsta kosti {0} stafi.' },
  validationMaxLength: { one: 'Sláðu inn í mesta lagi {0} staf.', other: 'Sláðu inn í mesta lagi {0} stafi.' },
  validationRangeLength: 'Sláðu inn gildi þar sem fjöldi stafa er á bilinu {0} til {1}.',
  validationNumber: 'Sláðu inn gilda tölu.',
  validationDigits: 'Sláðu aðeins inn tölustafi.',
  validationEmail: 'Sláðu inn gilt netfang.',
  validationUrl: 'Sláðu inn gilda vefslóð.',
  validationDate: 'Sláðu inn gilda dagsetningu.',
  validationDateIso: 'Sláðu inn gilda dagsetningu (ISO).',
  validationCreditcard: 'Sláðu inn gilt kreditkortanúmer.',
  validationTel: 'Sláðu inn gilt símanúmer.',
  validationPattern: 'Sláðu inn rétt gildi.',
  validationValidate: 'Sláðu inn rétt gildi.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Loka',
  moved: (position: { readonly x: number; readonly y: number }): string => `Fært í ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Stærð breytt í ${size.width} × ${size.height}`,
  resize: 'Breyta stærð',
  // Logical edges named for left-to-right text (`start` is the left edge).
  resizeEdge: (edge: string): string => `Breyta stærð (${EDGES[edge] ?? edge})`,
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'efri brún',
  bottom: 'neðri brún',
  start: 'vinstri brún',
  end: 'hægri brún',
  topStart: 'efra vinstra horn',
  topEnd: 'efra hægra horn',
  bottomStart: 'neðra vinstra horn',
  bottomEnd: 'neðra hægra horn',
};
