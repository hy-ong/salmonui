// Amharic text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'ምንም ውሂብ የለም',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'መጠን ቀይር',
  collapsePane: 'ሰብስብ',
  expandPane: 'ዘርጋ',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'ፓነል',
  instructions: 'ፓነሉን ለማንሳት Enter ወይም Space ይጫኑ። የቀስት ቁልፎች ያንቀሳቅሱታል፣ Shift ከቀስት ቁልፎች ጋር መጠኑን ይቀይራል፣ Enter ወይም Space ያስቀምጠዋል፣ Escape ያቋርጣል።',
  grabbed: '{label}፦ ከረድፍ {row}፣ ዓምድ {column} ተነስቷል።',
  moved: '{label}፦ ወደ ረድፍ {row}፣ ዓምድ {column} ተወስዷል።',
  resized: '{label}፦ መጠኑ ወደ {width} በ{height} ተቀይሯል።',
  dropped: '{label}፦ ረድፍ {row}፣ ዓምድ {column} ላይ ተቀምጧል።',
  cancelled: '{label}፦ ወደ ረድፍ {row}፣ ዓምድ {column} ተመልሷል።',
});
