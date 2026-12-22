// Punjabi (Gurmukhi) text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'ਕੋਈ ਡਾਟਾ ਨਹੀਂ',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'ਆਕਾਰ ਬਦਲੋ',
  collapsePane: 'ਸਮੇਟੋ',
  expandPane: 'ਫੈਲਾਓ',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'ਪੈਨਲ',
  instructions: 'ਪੈਨਲ ਚੁੱਕਣ ਲਈ Enter ਜਾਂ Space ਦਬਾਓ। ਤੀਰ ਵਾਲੀਆਂ ਕੁੰਜੀਆਂ ਨਾਲ ਇਸਨੂੰ ਹਿਲਾਓ, Shift ਅਤੇ ਤੀਰ ਵਾਲੀਆਂ ਕੁੰਜੀਆਂ ਨਾਲ ਆਕਾਰ ਬਦਲੋ, Enter ਜਾਂ Space ਨਾਲ ਇਸਨੂੰ ਰੱਖੋ, Escape ਨਾਲ ਰੱਦ ਕਰੋ।',
  grabbed: '{label}: ਚੁੱਕਿਆ ਗਿਆ, ਕਤਾਰ {row}, ਕਾਲਮ {column}।',
  moved: '{label}: ਹਿਲਾਇਆ ਗਿਆ, ਕਤਾਰ {row}, ਕਾਲਮ {column}।',
  resized: '{label}: ਨਵਾਂ ਆਕਾਰ {width} × {height}।',
  dropped: '{label}: ਰੱਖਿਆ ਗਿਆ, ਕਤਾਰ {row}, ਕਾਲਮ {column}।',
  cancelled: '{label}: ਪਹਿਲੀ ਥਾਂ ’ਤੇ ਵਾਪਸ, ਕਤਾਰ {row}, ਕਾਲਮ {column}।',
});
