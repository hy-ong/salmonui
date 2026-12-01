// Kaingang text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Campo vỹ rán sór.',
  validationMin: 'Valor {0} ketũmỹr mág ũ rán.',
  validationMax: 'Valor {0} ketũmỹr sĩ ũ rán.',
  validationRange: 'Valor {0} kar {1} ki ũ rán.',
  validationMinLength: 'Vẽnhrá {0} ketũmỹr mág rán.',
  validationMaxLength: 'Vẽnhrá {0} kri tũ rán.',
  validationRangeLength: 'Vẽnhrá {0} kar {1} ki rán.',
  validationNumber: 'Nũmẽru há ũ rán.',
  validationDigits: 'Nũmẽru pir rán.',
  validationEmail: 'E-mail há ũ rán.',
  validationUrl: 'URL há ũ rán.',
  validationDate: 'Kurã há ũ rán.',
  validationDateIso: 'Kurã há ũ rán (ISO).',
  validationCreditcard: 'Cartão nũmẽru há ũ rán.',
  validationTel: 'Telefone nũmẽru há ũ rán.',
  validationPattern: 'Valor há ũ rán.',
  validationValidate: 'Valor há ũ rán.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'borda kri',
  bottom: 'borda ẽprã',
  start: 'borda esquerda',
  end: 'borda direita',
  topStart: 'canto kri esquerda',
  topEnd: 'canto kri direita',
  bottomStart: 'canto ẽprã esquerda',
  bottomEnd: 'canto ẽprã direita',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Fechar',
  moved: (position: { readonly x: number; readonly y: number }): string => `Ẽmã tag: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Tamanho tag: ${size.width} × ${size.height}`,
  resize: 'Tamanho',
  resizeEdge: (edge: string): string => `Tamanho (${EDGES[edge] ?? edge})`,
});
