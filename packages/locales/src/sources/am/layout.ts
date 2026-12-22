// Amharic text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'ቅዳ',
  copied: 'ተቀድቷል',
  expand: 'ዘርጋ',
  collapse: 'ሰብስብ',
});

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

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'ቅድመ እይታ',
  close: 'ዝጋ',
  previous: 'ቀዳሚ',
  next: 'ቀጣይ',
  zoomIn: 'አጉላ',
  zoomOut: 'አሳንስ',
  rotateLeft: 'ወደ ግራ አዙር',
  rotateRight: 'ወደ ቀኝ አዙር',
  flipHorizontal: 'በአግድም ገልብጥ',
  flipVertical: 'በቁም ገልብጥ',
  reset: 'ዳግም አስጀምር',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'ስኬት',
  error: 'ስህተት',
  info: 'መረጃ',
  warning: 'ማስጠንቀቂያ',
  notFound: 'ገጹ አልተገኘም',
  forbidden: 'መዳረሻ ተከልክሏል',
  serverError: 'የአገልጋይ ስህተት',
});
