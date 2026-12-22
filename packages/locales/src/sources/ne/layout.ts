// Nepali text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'प्रतिलिपि गर्नुहोस्',
  copied: 'प्रतिलिपि गरियो',
  expand: 'विस्तार गर्नुहोस्',
  collapse: 'खुम्च्याउनुहोस्',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'डेटा छैन',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'आकार बदल्नुहोस्',
  collapsePane: 'खुम्च्याउनुहोस्',
  expandPane: 'विस्तार गर्नुहोस्',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'प्यानल',
  instructions: 'प्यानल उठाउन Enter वा Space थिच्नुहोस्। सार्न तीर कुञ्जी, आकार बदल्न Shift र तीर कुञ्जी, राख्न Enter वा Space र रद्द गर्न Escape थिच्नुहोस्।',
  grabbed: 'उठाइयो: {label}। पङ्क्ति {row}, स्तम्भ {column}।',
  moved: 'सारियो: {label}। पङ्क्ति {row}, स्तम्भ {column}।',
  resized: 'आकार बदलियो: {label}। {width} × {height}।',
  dropped: 'राखियो: {label}। पङ्क्ति {row}, स्तम्भ {column}।',
  cancelled: 'पहिलेको स्थानमा फर्काइयो: {label}। पङ्क्ति {row}, स्तम्भ {column}।',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'पूर्वावलोकन',
  close: 'बन्द गर्नुहोस्',
  previous: 'अघिल्लो',
  next: 'अर्को',
  zoomIn: 'ठुलो पार्नुहोस्',
  zoomOut: 'सानो पार्नुहोस्',
  rotateLeft: 'बायाँतिर घुमाउनुहोस्',
  rotateRight: 'दायाँतिर घुमाउनुहोस्',
  flipHorizontal: 'तेर्सो पल्टाउनुहोस्',
  flipVertical: 'ठाडो पल्टाउनुहोस्',
  reset: 'रिसेट गर्नुहोस्',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'सफलता',
  error: 'त्रुटि',
  info: 'जानकारी',
  warning: 'चेतावनी',
  notFound: 'पृष्ठ फेला परेन',
  forbidden: 'पहुँच अस्वीकृत',
  serverError: 'सर्भर त्रुटि',
});
