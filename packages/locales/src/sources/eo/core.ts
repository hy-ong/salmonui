// Esperanto text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Ĉi tiu kampo estas deviga.',
  validationMin: 'Bonvolu enigi valoron egalan al aŭ pli grandan ol {0}.',
  validationMax: 'Bonvolu enigi valoron egalan al aŭ malpli grandan ol {0}.',
  validationRange: 'Bonvolu enigi valoron inter {0} kaj {1}.',
  validationMinLength: { one: 'Bonvolu enigi almenaŭ {0} signon.', other: 'Bonvolu enigi almenaŭ {0} signojn.' },
  validationMaxLength: { one: 'Bonvolu enigi maksimume {0} signon.', other: 'Bonvolu enigi maksimume {0} signojn.' },
  validationRangeLength: 'Bonvolu enigi valoron longan inter {0} kaj {1} signoj.',
  validationNumber: 'Bonvolu enigi validan nombron.',
  validationDigits: 'Bonvolu enigi nur ciferojn.',
  validationEmail: 'Bonvolu enigi validan retpoŝtadreson.',
  validationUrl: 'Bonvolu enigi validan URL-on.',
  validationDate: 'Bonvolu enigi validan daton.',
  validationDateIso: 'Bonvolu enigi validan daton (ISO).',
  validationCreditcard: 'Bonvolu enigi validan numeron de kreditkarto.',
  validationTel: 'Bonvolu enigi validan telefonnumeron.',
  validationPattern: 'Bonvolu enigi ĝustan valoron.',
  validationValidate: 'Bonvolu enigi ĝustan valoron.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'supra rando',
  bottom: 'malsupra rando',
  start: 'komenca rando',
  end: 'fina rando',
  topStart: 'supra komenca angulo',
  topEnd: 'supra fina angulo',
  bottomStart: 'malsupra komenca angulo',
  bottomEnd: 'malsupra fina angulo',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Fermi',
  moved: (position: { readonly x: number; readonly y: number }): string => `Nova pozicio: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Nova grando: ${size.width} × ${size.height}`,
  resize: 'Ŝanĝi grandon',
  resizeEdge: (edge: string): string => `Ŝanĝi grandon (${EDGES[edge] ?? edge})`,
});
