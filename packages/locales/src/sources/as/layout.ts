// Assamese text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'কপি কৰক',
  copied: 'কপি কৰা হ’ল',
  expand: 'বিস্তাৰ কৰক',
  collapse: 'সংকোচন কৰক',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'আকাৰ সলনি কৰক',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'পেনেল',
  instructions: 'পেনেলখন তুলি ল’বলৈ Enter বা স্পেচ টিপক। কাঁড় কীবোৰে ইয়াক স্থানান্তৰ কৰে, Shift ৰ সৈতে কাঁড় কীবোৰে আকাৰ সলনি কৰে, Enter বা স্পেচে এৰি দিয়ে, Escape এ বাতিল কৰে।',
  grabbed: 'তুলি লোৱা হ’ল: {label}, শাৰী {row}, স্তম্ভ {column}।',
  moved: 'স্থানান্তৰ কৰা হ’ল: {label}, শাৰী {row}, স্তম্ভ {column}।',
  resized: 'আকাৰ সলনি কৰা হ’ল: {label}, {width} × {height}।',
  dropped: 'এৰি দিয়া হ’ল: {label}, শাৰী {row}, স্তম্ভ {column}।',
  cancelled: 'পূৰ্বৰ স্থানলৈ ঘূৰি গ’ল: {label}, শাৰী {row}, স্তম্ভ {column}।',
});
