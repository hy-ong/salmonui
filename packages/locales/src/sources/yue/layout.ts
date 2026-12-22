// Cantonese (Traditional, Hong Kong) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: '複製',
  copied: '已複製',
  expand: '展開',
  collapse: '收埋',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: '調整大細',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: '面板',
  instructions: '撳 Enter 或者空白鍵攞起面板。用方向鍵移動，用 Shift 加方向鍵調整大細，撳 Enter 或者空白鍵放低，撳 Escape 取消。',
  grabbed: '喺第 {row} 列第 {column} 欄攞起咗 {label}。',
  moved: '{label} 移咗去第 {row} 列第 {column} 欄。',
  resized: '{label} 嘅大細改咗做 {width} × {height}。',
  dropped: '{label} 放咗喺第 {row} 列第 {column} 欄。',
  cancelled: '{label} 返咗去第 {row} 列第 {column} 欄。',
});
