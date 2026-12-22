// Tamil text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'நகலெடு',
  copied: 'நகலெடுக்கப்பட்டது',
  expand: 'விரி',
  collapse: 'சுருக்கு',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'அளவை மாற்று',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'பலகம்',
  instructions: 'பலகத்தை எடுக்க Enter அல்லது Space விசையை அழுத்தவும். அதை நகர்த்த அம்புக்குறி விசைகளையும், அளவை மாற்ற Shift மற்றும் அம்புக்குறி விசைகளையும், வைக்க Enter அல்லது Space விசையையும், ரத்துசெய்ய Escape விசையையும் பயன்படுத்தவும்.',
  grabbed: '{label} எடுக்கப்பட்டது: வரிசை {row}, நெடுவரிசை {column}.',
  moved: '{label} நகர்த்தப்பட்டது: வரிசை {row}, நெடுவரிசை {column}.',
  resized: '{label}, புதிய அளவு: {width} × {height}.',
  dropped: '{label} வைக்கப்பட்டது: வரிசை {row}, நெடுவரிசை {column}.',
  cancelled: '{label} பழைய இடத்திற்குத் திரும்பியது: வரிசை {row}, நெடுவரிசை {column}.',
});
