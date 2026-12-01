// Bodo text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'महर सोलाय',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'पेनेल',
  instructions: 'पेनेलखौ लानो Enter एबा Space नेनदाव। एरो कीफोरजों बेखौ होखां, Shift आरो एरो कीफोरजों बेनि महर सोलाय, Enter एबा Space-जों बेखौ दोन, Escape-जों बातिल खालाम।',
  grabbed: 'लाजाबाय: {label}। सारि {row}, कलाम {column}।',
  moved: 'होखांजाबाय: {label}। सारि {row}, कलाम {column}।',
  resized: 'महर सोलायजाबाय: {label}। {width} × {height}।',
  dropped: 'दोनजाबाय: {label}। सारि {row}, कलाम {column}।',
  cancelled: 'फिनफैबाय: {label}। सारि {row}, कलाम {column}।',
});
