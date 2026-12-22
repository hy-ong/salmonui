// Telugu text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'కాపీ చేయండి',
  copied: 'కాపీ చేయబడింది',
  expand: 'విస్తరించండి',
  collapse: 'కుదించండి',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'పరిమాణం మార్చండి',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'ప్యానెల్',
  instructions: 'ప్యానెల్‌ను పట్టుకోవడానికి Enter లేదా Space నొక్కండి. దాన్ని తరలించడానికి బాణం కీలను, పరిమాణం మార్చడానికి Shiftతో పాటు బాణం కీలను, వదలడానికి Enter లేదా Spaceను, రద్దు చేయడానికి Escapeను నొక్కండి.',
  grabbed: 'పట్టుకున్నది: {label}. అడ్డు వరుస {row}, నిలువు వరుస {column}.',
  moved: 'తరలించినది: {label}. అడ్డు వరుస {row}, నిలువు వరుస {column}.',
  resized: 'పరిమాణం మార్చినది: {label}. కొత్త పరిమాణం: {width} × {height}.',
  dropped: 'వదిలినది: {label}. అడ్డు వరుస {row}, నిలువు వరుస {column}.',
  cancelled: 'పాత స్థానానికి తిరిగి వచ్చినది: {label}. అడ్డు వరుస {row}, నిలువు వరుస {column}.',
});
