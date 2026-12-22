// Tamil text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'நகலெடு',
  copied: 'நகலெடுக்கப்பட்டது',
  expand: 'விரி',
  collapse: 'சுருக்கு',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'தரவு இல்லை',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'அளவை மாற்று',
  collapsePane: 'சுருக்கு',
  expandPane: 'விரி',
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

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'முன்னோட்டம்',
  close: 'மூடு',
  previous: 'முந்தையது',
  next: 'அடுத்தது',
  zoomIn: 'பெரிதாக்கு',
  zoomOut: 'சிறிதாக்கு',
  rotateLeft: 'இடப்புறம் சுழற்று',
  rotateRight: 'வலப்புறம் சுழற்று',
  flipHorizontal: 'கிடைமட்டமாகப் புரட்டு',
  flipVertical: 'செங்குத்தாகப் புரட்டு',
  reset: 'மீட்டமை',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'வெற்றி',
  error: 'பிழை',
  info: 'தகவல்',
  warning: 'எச்சரிக்கை',
  notFound: 'பக்கம் கிடைக்கவில்லை',
  forbidden: 'அணுகல் மறுக்கப்பட்டது',
  serverError: 'சேவையகப் பிழை',
});
