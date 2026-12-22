// Bengali text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'কপি করুন',
  copied: 'কপি করা হয়েছে',
  expand: 'প্রসারিত করুন',
  collapse: 'সংকুচিত করুন',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'আকার পরিবর্তন করুন',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'প্যানেল',
  instructions: 'প্যানেলটি তুলতে Enter বা Space চাপুন। তীর-কী দিয়ে এটি সরান, Shift ও তীর-কী দিয়ে আকার পরিবর্তন করুন, নতুন স্থানে রাখতে Enter বা Space এবং বাতিল করতে Escape চাপুন।',
  grabbed: '{label} তোলা হয়েছে: সারি {row}, কলাম {column}।',
  moved: '{label} সরানো হয়েছে: সারি {row}, কলাম {column}।',
  resized: '{label}: নতুন আকার {width} × {height}।',
  dropped: '{label} রাখা হয়েছে: সারি {row}, কলাম {column}।',
  cancelled: '{label} আগের স্থানে ফিরেছে: সারি {row}, কলাম {column}।',
});
