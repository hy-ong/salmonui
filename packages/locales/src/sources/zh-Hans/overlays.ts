// zh-CN text of the @salmonui/overlays families (see ../zh-CN.ts). Dialog
// and Drawer read the `dialog` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

export const alertDialog: LocalePack['alertDialog'] = /* @__PURE__ */ Object.freeze({
  ok: '确定',
  cancel: '取消',
  loading: '加载中',
  error: '发生错误，请重试。',
});

export const tour: LocalePack['tour'] = /* @__PURE__ */ Object.freeze({
  previous: '上一步',
  next: '下一步',
  finish: '完成',
  close: '关闭',
});
