// Māori text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Me whakakī tēnei āpure.',
  validationMin: 'Tāurutia he uara e rite ana ki te {0}, he nui ake rānei.',
  validationMax: 'Tāurutia he uara e rite ana ki te {0}, he iti iho rānei.',
  validationRange: 'Tāurutia he uara i waenga i te {0} me te {1}.',
  validationMinLength: { other: 'Tāurutia kia {0} pūāhua neke atu.' },
  validationMaxLength: { other: 'Tāurutia kia {0} pūāhua heke iho.' },
  validationRangeLength: { other: 'Tāurutia he uara kei waenga i te {0} me te {1} pūāhua te roa.' },
  validationNumber: 'Tāurutia he tau tika.',
  validationDigits: 'Tāurutia he mati anake.',
  validationEmail: 'Tāurutia he wāhitau īmēra tika.',
  validationUrl: 'Tāurutia he URL tika.',
  validationDate: 'Tāurutia he rā tika.',
  validationDateIso: 'Tāurutia he rā tika (ISO).',
  validationCreditcard: 'Tāurutia he tau kāri nama tika.',
  validationTel: 'Tāurutia he tau waea tika.',
  validationPattern: 'Tāurutia he uara tika.',
  validationValidate: 'Tāurutia he uara tika.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'runga',
  bottom: 'raro',
  start: 'taha mauī',
  end: 'taha matau',
  topStart: 'runga mauī',
  topEnd: 'runga matau',
  bottomStart: 'raro mauī',
  bottomEnd: 'raro matau',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Katia',
  moved: (position: { readonly x: number; readonly y: number }): string => `Kua nekehia ki ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Kua panonihia te rahi ki ${size.width} × ${size.height}`,
  resize: 'Panonitia te rahi',
  resizeEdge: (edge: string): string => `Panonitia te rahi (${EDGES[edge] ?? edge})`,
});
