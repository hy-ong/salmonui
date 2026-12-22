// Telugu text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'కాపీ చేయండి',
  copied: 'కాపీ చేయబడింది',
  expand: 'విస్తరించండి',
  collapse: 'కుదించండి',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'డేటా లేదు',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'పరిమాణం మార్చండి',
  collapsePane: 'కుదించండి',
  expandPane: 'విస్తరించండి',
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

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'ప్రివ్యూ',
  close: 'మూసివేయండి',
  previous: 'మునుపటిది',
  next: 'తర్వాతిది',
  zoomIn: 'దగ్గరగా చూపండి',
  zoomOut: 'దూరంగా చూపండి',
  rotateLeft: 'ఎడమకు తిప్పండి',
  rotateRight: 'కుడికి తిప్పండి',
  flipHorizontal: 'అడ్డంగా ప్రతిబింబించండి',
  flipVertical: 'నిలువుగా ప్రతిబింబించండి',
  reset: 'రీసెట్ చేయండి',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'విజయం',
  error: 'లోపం',
  info: 'సమాచారం',
  warning: 'హెచ్చరిక',
  notFound: 'పేజీ కనుగొనబడలేదు',
  forbidden: 'యాక్సెస్ నిరాకరించబడింది',
  serverError: 'సర్వర్ లోపం',
});
