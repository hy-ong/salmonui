// Marathi text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'डेटा नाही',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'आकार बदला',
  collapsePane: 'संकुचित करा',
  expandPane: 'विस्तृत करा',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'पॅनल',
  instructions: 'पॅनल उचलण्यासाठी Enter किंवा Space दाबा. ते हलवण्यासाठी बाण की, आकार बदलण्यासाठी Shift सह बाण की, ठेवण्यासाठी Enter किंवा Space आणि रद्द करण्यासाठी Escape वापरा.',
  grabbed: 'उचललेले पॅनल: {label}, पंक्ती {row}, स्तंभ {column}.',
  moved: 'हलवलेले पॅनल: {label}, पंक्ती {row}, स्तंभ {column}.',
  resized: 'आकार बदललेले पॅनल: {label}, {width} × {height}.',
  dropped: 'ठेवलेले पॅनल: {label}, पंक्ती {row}, स्तंभ {column}.',
  cancelled: 'मूळ जागी परत ठेवलेले पॅनल: {label}, पंक्ती {row}, स्तंभ {column}.',
});
