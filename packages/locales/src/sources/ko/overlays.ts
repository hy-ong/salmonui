// ko text of the @salmonui/overlays families (see ../ko.ts). Dialog
// and Drawer read the `dialog` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

export const alertDialog: LocalePack['alertDialog'] = /* @__PURE__ */ Object.freeze({
  ok: '확인',
  cancel: '취소',
  loading: '로딩 중',
  error: '오류가 발생했습니다. 다시 시도해 주세요.',
});

export const tour: LocalePack['tour'] = /* @__PURE__ */ Object.freeze({
  previous: '이전',
  next: '다음',
  finish: '완료',
  close: '닫기',
});
