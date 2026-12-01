// Bhojpuri text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'साइज बदलीं',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'पैनल',
  instructions: 'पैनल उठावे खातिर Enter भा Space दबाईं। तीर वाला बटन से खिसकाईं, Shift के साथे तीर वाला बटन से साइज बदलीं, Enter भा Space से छोड़ीं, Escape से रद्द करीं।',
  grabbed: '{label} पंक्ति {row}, कॉलम {column} पर उठावल गइल।',
  moved: '{label} पंक्ति {row}, कॉलम {column} पर खिसकल।',
  resized: '{label} के साइज {width} × {height} भइल।',
  dropped: '{label} पंक्ति {row}, कॉलम {column} पर छोड़ल गइल।',
  cancelled: '{label} पंक्ति {row}, कॉलम {column} पर वापस आइल।',
});
