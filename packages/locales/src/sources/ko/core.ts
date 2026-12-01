// ko text of the @salmonui/core families (see ../ko.ts): the shared
// form field validation messages and the dialog core (Dialog, AlertDialog,
// Drawer).

import type { LocalePack } from '../../locale-pack.js';

/** Validation messages of every form field; `{0}` / `{1}` are the rule arguments. */
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: '필수 항목입니다.',
  validationMin: '{0} 이상의 값을 입력하세요.',
  validationMax: '{0} 이하의 값을 입력하세요.',
  validationRange: '{0}에서 {1} 사이의 값을 입력하세요.',
  validationMinLength: '{0}자 이상 입력하세요.',
  validationMaxLength: '{0}자 이하로 입력하세요.',
  validationRangeLength: '{0}자 이상 {1}자 이하로 입력하세요.',
  validationNumber: '올바른 숫자를 입력하세요.',
  validationDigits: '숫자만 입력하세요.',
  validationEmail: '올바른 이메일 주소를 입력하세요.',
  validationUrl: '올바른 URL을 입력하세요.',
  validationDate: '올바른 날짜를 입력하세요.',
  validationDateIso: '올바른 날짜(ISO 형식)를 입력하세요.',
  validationCreditcard: '올바른 신용카드 번호를 입력하세요.',
  validationTel: '올바른 전화번호를 입력하세요.',
  validationPattern: '올바른 값을 입력하세요.',
  validationValidate: '올바른 값을 입력하세요.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: '닫기',
  moved: (position: { readonly x: number; readonly y: number }): string => `${position.x}, ${position.y}(으)로 이동했습니다`,
  resized: (size: { readonly width: number; readonly height: number }): string => `크기를 ${size.width} × ${size.height}(으)로 조정했습니다`,
  resize: '크기 조정',
  // Logical edges named for left-to-right text (`start` is the left edge).
  resizeEdge: (edge: string): string => `크기 조정(${EDGES[edge] ?? edge})`,
});

const EDGES: Readonly<Record<string, string>> = { top: '위쪽', bottom: '아래쪽', start: '왼쪽', end: '오른쪽', topStart: '왼쪽 위 모서리', topEnd: '오른쪽 위 모서리', bottomStart: '왼쪽 아래 모서리', bottomEnd: '오른쪽 아래 모서리' };
