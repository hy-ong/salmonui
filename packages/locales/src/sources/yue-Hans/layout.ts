// Cantonese (Simplified, Guangdong) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: '冇数据',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: '调整大小',
  collapsePane: '收埋',
  expandPane: '展开',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: '面板',
  instructions: '揿 Enter 或者空格键拎起面板。用方向键移动，用 Shift 加方向键调整大小，揿 Enter 或者空格键放低，揿 Escape 取消。',
  grabbed: '喺第 {row} 行第 {column} 列拎起咗 {label}。',
  moved: '{label} 移咗去第 {row} 行第 {column} 列。',
  resized: '{label} 嘅大小改咗做 {width} × {height}。',
  dropped: '{label} 放咗喺第 {row} 行第 {column} 列。',
  cancelled: '{label} 返咗去第 {row} 行第 {column} 列。',
});
