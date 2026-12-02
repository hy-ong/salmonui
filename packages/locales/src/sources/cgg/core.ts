// Chiga (Rukiga) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

const EDGES: Readonly<Record<string, string>> = {
  top: 'ahaiguru',
  bottom: 'ahansi',
  start: 'aha kutandika',
  end: 'aha muheru',
  topStart: 'ahaiguru, aha kutandika',
  topEnd: 'ahaiguru, aha muheru',
  bottomStart: 'ahansi, aha kutandika',
  bottomEnd: 'ahansi, aha muheru',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Ekiikaro eki kiteekwa kwijuzibwa.',
  validationMin: 'Teekamu omuhendo ogutari ahansi ya {0}.',
  validationMax: 'Teekamu omuhendo ogutarikurenga {0}.',
  validationRange: 'Teekamu omuhendo oguri ahagati ya {0} na {1}.',
  validationMinLength: { one: 'Teekamu enyuguta {0} nari kurenga.', other: 'Teekamu enyuguta {0} nari kurenga.' },
  validationMaxLength: { one: 'Teekamu enyuguta zitarikurenga {0}.', other: 'Teekamu enyuguta zitarikurenga {0}.' },
  validationRangeLength: { one: 'Teekamu enyuguta ahagati ya {0} na {1}.', other: 'Teekamu enyuguta ahagati ya {0} na {1}.' },
  validationNumber: 'Teekamu omubare ogurikuhikire.',
  validationDigits: 'Teekamu enamba zonka.',
  validationEmail: 'Teekamu endagiriro ya imeeri erikuhikire.',
  validationUrl: 'Teekamu URL erikuhikire.',
  validationDate: 'Teekamu eizooba erikuhikire.',
  validationDateIso: 'Teekamu eizooba erikuhikire (ISO).',
  validationCreditcard: 'Teekamu enamba ya kaadi ya bbanka erikuhikire.',
  validationTel: 'Teekamu enamba ya simu erikuhikire.',
  validationPattern: 'Teekamu omuhendo ogurikuhikire.',
  validationValidate: 'Teekamu omuhendo ogurikuhikire.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Kinga',
  moved: (position: { readonly x: number; readonly y: number }): string => `Omwanya omuhyaka: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Obunene obuhyaka: ${size.width} × ${size.height}`,
  resize: 'Hindura obunene',
  resizeEdge: (edge: string): string => `Hindura obunene (${EDGES[edge] ?? edge})`,
});
