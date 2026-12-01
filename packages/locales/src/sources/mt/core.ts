// Maltese text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

// The Data Grid and the Query Builder repeat the same messages. The lengths
// count by `{1}`/`{0}`: "karattru" (singular) for 1 and from 11 on,
// "karattri" (plural) for 0 and 2 to 10.
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Dan il-qasam huwa obbligatorju.',
  validationMin: 'Daħħal valur akbar minn jew ugwali għal {0}.',
  validationMax: 'Daħħal valur iżgħar minn jew ugwali għal {0}.',
  validationRange: 'Daħħal valur bejn {0} u {1}.',
  validationMinLength: {
    one: 'Daħħal mill-inqas {0} karattru.',
    two: 'Daħħal mill-inqas {0} karattri.',
    few: 'Daħħal mill-inqas {0} karattri.',
    many: 'Daħħal mill-inqas {0} karattru.',
    other: 'Daħħal mill-inqas {0} karattru.',
  },
  validationMaxLength: {
    one: 'Daħħal mhux aktar minn {0} karattru.',
    two: 'Daħħal mhux aktar minn {0} karattri.',
    few: 'Daħħal mhux aktar minn {0} karattri.',
    many: 'Daħħal mhux aktar minn {0} karattru.',
    other: 'Daħħal mhux aktar minn {0} karattru.',
  },
  validationRangeLength: {
    one: 'Daħħal valur ta’ tul bejn {0} u {1} karattru.',
    two: 'Daħħal valur ta’ tul bejn {0} u {1} karattri.',
    few: 'Daħħal valur ta’ tul bejn {0} u {1} karattri.',
    many: 'Daħħal valur ta’ tul bejn {0} u {1} karattru.',
    other: 'Daħħal valur ta’ tul bejn {0} u {1} karattru.',
  },
  validationNumber: 'Daħħal numru validu.',
  validationDigits: 'Daħħal ċifri biss.',
  validationEmail: 'Daħħal indirizz tal-email validu.',
  validationUrl: 'Daħħal URL validu.',
  validationDate: 'Daħħal data valida.',
  validationDateIso: 'Daħħal data valida (ISO).',
  validationCreditcard: 'Daħħal numru validu ta’ karta tal-kreditu.',
  validationTel: 'Daħħal numru tat-telefon validu.',
  validationPattern: 'Daħħal valur korrett.',
  validationValidate: 'Daħħal valur korrett.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'fuq',
  bottom: 'isfel',
  start: 'bidu',
  end: 'tmiem',
  topStart: 'fuq, bidu',
  topEnd: 'fuq, tmiem',
  bottomStart: 'isfel, bidu',
  bottomEnd: 'isfel, tmiem',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Agħlaq',
  moved: (position: { readonly x: number; readonly y: number }): string => `Pożizzjoni ġdida: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Daqs ġdid: ${size.width} × ${size.height}`,
  resize: 'Ibdel id-daqs',
  resizeEdge: (edge: string): string => `Ibdel id-daqs (${EDGES[edge] ?? edge})`,
});
