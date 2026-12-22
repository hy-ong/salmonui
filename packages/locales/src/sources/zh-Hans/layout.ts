// zh-CN text of the @salmonui/layout families (see ../zh-CN.ts).

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: '复制',
  copied: '已复制',
  expand: '展开',
  collapse: '收起',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: '暂无数据',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: '调整大小',
  collapsePane: '收起',
  expandPane: '展开',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: '面板',
  instructions: '按 Enter 或空格键拿起面板。方向键移动面板，Shift 加方向键调整大小，Enter 或空格键放下，Esc 键取消。',
  grabbed: '已拿起 {label}，位于第 {row} 行、第 {column} 列。',
  moved: '{label} 已移至第 {row} 行、第 {column} 列。',
  resized: '{label} 已调整为 {width} × {height}。',
  dropped: '{label} 已放置在第 {row} 行、第 {column} 列。',
  cancelled: '{label} 已返回第 {row} 行、第 {column} 列。',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: '预览',
  close: '关闭',
  previous: '上一张',
  next: '下一张',
  zoomIn: '放大',
  zoomOut: '缩小',
  rotateLeft: '向左旋转',
  rotateRight: '向右旋转',
  flipHorizontal: '水平翻转',
  flipVertical: '垂直翻转',
  reset: '重置',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: '成功',
  error: '错误',
  info: '信息',
  warning: '警告',
  notFound: '找不到页面',
  forbidden: '无权访问',
  serverError: '服务器错误',
});
