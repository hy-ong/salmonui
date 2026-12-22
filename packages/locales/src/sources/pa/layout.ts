// Punjabi (Gurmukhi) text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'ਕਾਪੀ ਕਰੋ',
  copied: 'ਕਾਪੀ ਕੀਤਾ ਗਿਆ',
  expand: 'ਫੈਲਾਓ',
  collapse: 'ਸਮੇਟੋ',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'ਆਕਾਰ ਬਦਲੋ',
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
