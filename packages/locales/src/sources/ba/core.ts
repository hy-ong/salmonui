// Bashkir text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

const EDGES: Readonly<Record<string, string>> = {
  top: 'өҫкө сит',
  bottom: 'аҫҡы сит',
  start: 'башланғыс сит',
  end: 'аҙаҡҡы сит',
  topStart: 'өҫкө башланғыс мөйөш',
  topEnd: 'өҫкө аҙаҡҡы мөйөш',
  bottomStart: 'аҫҡы башланғыс мөйөш',
  bottomEnd: 'аҫҡы аҙаҡҡы мөйөш',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Был ҡырҙы тултырыу мотлаҡ.',
  validationMin: 'Ҡиммәт {0} йәки унан ҙурыраҡ булырға тейеш.',
  validationMax: 'Ҡиммәт {0} йәки унан бәләкәйерәк булырға тейеш.',
  validationRange: 'Ҡиммәт {0} менән {1} араһында булырға тейеш.',
  validationMinLength: 'Кәмендә {0} символ индерегеҙ.',
  validationMaxLength: 'Иң күбе {0} символ индерегеҙ.',
  validationRangeLength: 'Оҙонлоғо {0} менән {1} символ араһында булған ҡиммәт индерегеҙ.',
  validationNumber: 'Дөрөҫ һан индерегеҙ.',
  validationDigits: 'Тик цифрҙар ғына индерегеҙ.',
  validationEmail: 'Дөрөҫ электрон почта адресын индерегеҙ.',
  validationUrl: 'Дөрөҫ URL адресын индерегеҙ.',
  validationDate: 'Дөрөҫ дата индерегеҙ.',
  validationDateIso: 'Дөрөҫ дата индерегеҙ (ISO).',
  validationCreditcard: 'Дөрөҫ кредит картаһы номерын индерегеҙ.',
  validationTel: 'Дөрөҫ телефон номерын индерегеҙ.',
  validationPattern: 'Дөрөҫ ҡиммәт индерегеҙ.',
  validationValidate: 'Дөрөҫ ҡиммәт индерегеҙ.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Ябыу',
  moved: (position: { readonly x: number; readonly y: number }): string => `Күсерелде: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Ҙурлығы үҙгәртелде: ${size.width} × ${size.height}`,
  resize: 'Ҙурлыҡты үҙгәртеү',
  resizeEdge: (edge: string): string => `Ҙурлыҡты үҙгәртеү (${EDGES[edge] ?? edge})`,
});
