// Odia text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'କୌଣସି ଡାଟା ନାହିଁ',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'ଆକାର ବଦଳାନ୍ତୁ',
  collapsePane: 'ସଙ୍କୁଚିତ କରନ୍ତୁ',
  expandPane: 'ବିସ୍ତାର କରନ୍ତୁ',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'ପ୍ୟାନେଲ୍',
  instructions: 'ପ୍ୟାନେଲ୍ ଉଠାଇବାକୁ Enter କିମ୍ବା Space ଦବାନ୍ତୁ। ତୀର କୀ ଏହାକୁ ଘୁଞ୍ଚାଏ, Shift ସହ ତୀର କୀ ଏହାର ଆକାର ବଦଳାଏ, Enter କିମ୍ବା Space ଏହାକୁ ଛାଡ଼େ, Escape ବାତିଲ କରେ।',
  grabbed: 'ଉଠାଯାଇଛି: {label}, ଧାଡ଼ି {row}, ସ୍ତମ୍ଭ {column}।',
  moved: 'ଘୁଞ୍ଚାଯାଇଛି: {label}, ଧାଡ଼ି {row}, ସ୍ତମ୍ଭ {column}।',
  resized: 'ଆକାର ବଦଳାଯାଇଛି: {label}, {width} × {height}।',
  dropped: 'ଛଡ଼ାଯାଇଛି: {label}, ଧାଡ଼ି {row}, ସ୍ତମ୍ଭ {column}।',
  cancelled: 'ପୂର୍ବ ସ୍ଥାନକୁ ଫେରିଛି: {label}, ଧାଡ଼ି {row}, ସ୍ତମ୍ଭ {column}।',
});
