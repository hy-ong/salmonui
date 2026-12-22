// Hindi text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'कॉपी करें',
  copied: 'कॉपी किया गया',
  expand: 'विस्तृत करें',
  collapse: 'संक्षिप्त करें',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'कोई डेटा नहीं',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'आकार बदलें',
  collapsePane: 'संक्षिप्त करें',
  expandPane: 'विस्तृत करें',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'पैनल',
  instructions: 'पैनल उठाने के लिए Enter या स्पेस दबाएँ। तीर कुंजियों से इसे खिसकाएँ, Shift के साथ तीर कुंजियों से आकार बदलें, Enter या स्पेस से छोड़ें, Escape से रद्द करें।',
  grabbed: 'पैनल उठाया गया: {label}, पंक्ति {row}, कॉलम {column}।',
  moved: 'पैनल खिसकाया गया: {label}, पंक्ति {row}, कॉलम {column}।',
  resized: 'पैनल का आकार बदला गया: {label}, {width} × {height}।',
  dropped: 'पैनल छोड़ा गया: {label}, पंक्ति {row}, कॉलम {column}।',
  cancelled: 'पैनल वापस रखा गया: {label}, पंक्ति {row}, कॉलम {column}।',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'पूर्वावलोकन',
  close: 'बंद करें',
  previous: 'पिछला',
  next: 'अगला',
  zoomIn: 'ज़ूम इन करें',
  zoomOut: 'ज़ूम आउट करें',
  rotateLeft: 'बाएँ घुमाएँ',
  rotateRight: 'दाएँ घुमाएँ',
  flipHorizontal: 'क्षैतिज रूप से पलटें',
  flipVertical: 'लंबवत रूप से पलटें',
  reset: 'रीसेट करें',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'सफलता',
  error: 'त्रुटि',
  info: 'जानकारी',
  warning: 'चेतावनी',
  notFound: 'पेज नहीं मिला',
  forbidden: 'ऐक्सेस अस्वीकृत',
  serverError: 'सर्वर त्रुटि',
});
