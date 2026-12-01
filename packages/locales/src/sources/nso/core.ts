// Northern Sotho (Sesotho sa Leboa) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

// The edges of a resizable dialog (start is the left edge, end the right one).
const EDGES: Readonly<Record<string, string>> = {
  top: 'mollwane wa godimo',
  bottom: 'mollwane wa tlase',
  start: 'mollwane wa nngele',
  end: 'mollwane wa le letona',
  topStart: 'sekhutlo sa godimo ka nngele',
  topEnd: 'sekhutlo sa godimo ka le letona',
  bottomStart: 'sekhutlo sa tlase ka nngele',
  bottomEnd: 'sekhutlo sa tlase ka le letona',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Lefelo le le a nyakega.',
  validationMin: 'Hle tsenya boleng bjo bo lekanago le goba bo fetago {0}.',
  validationMax: 'Hle tsenya boleng bjo bo lekanago le goba bo lego ka tlase ga {0}.',
  validationRange: 'Hle tsenya boleng magareng ga {0} le {1}.',
  validationMinLength: { one: 'Hle tsenya bonyane tlhaka e {0}.', other: 'Hle tsenya bonyane ditlhaka tše {0}.' },
  validationMaxLength: 'Hle se tsenye ditlhaka tše di fetago {0}.',
  validationRangeLength: 'Hle tsenya boleng bjo palo ya ditlhaka tša bjona e lego magareng ga {0} le {1}.',
  validationNumber: 'Hle tsenya nomoro ye e nepagetšego.',
  validationDigits: 'Hle tsenya dinomoro feela.',
  validationEmail: 'Hle tsenya aterese ya imeile ye e nepagetšego.',
  validationUrl: 'Hle tsenya URL ye e nepagetšego.',
  validationDate: 'Hle tsenya letšatšikgwedi le le nepagetšego.',
  validationDateIso: 'Hle tsenya letšatšikgwedi le le nepagetšego (ISO).',
  validationCreditcard: 'Hle tsenya nomoro ye e nepagetšego ya karata ya mokitlana.',
  validationTel: 'Hle tsenya nomoro ye e nepagetšego ya mogala.',
  validationPattern: 'Hle tsenya boleng bjo bo nepagetšego.',
  validationValidate: 'Hle tsenya boleng bjo bo nepagetšego.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Tswalela',
  moved: (position: { readonly x: number; readonly y: number }): string => `E šuthišeditšwe go ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Bogolo bjo bofsa: ${size.width} × ${size.height}`,
  resize: 'Fetola bogolo',
  resizeEdge: (edge: string): string => `Fetola bogolo (${EDGES[edge] ?? edge})`,
});
