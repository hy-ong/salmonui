// Kazakh (Arabic script, as written in China) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'كوشىرۋ',
  copied: 'كوشىرىلدى',
  expand: 'جايۋ',
  collapse: 'جيۋ',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'دەرەكتەر جوق',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'ولشەمىن وزگەرتۋ',
  collapsePane: 'جيۋ',
  expandPane: 'جايۋ',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'پانەل',
  instructions: 'پانەلدى ۇستاۋ ٴۇشىن Enter نەمەسە بوس ورىن پەرنەسىن باسىڭىز. كورسەتكى پەرنەلەر ونى جىلجىتادى، Shift جانە كورسەتكى پەرنەلەر ولشەمىن وزگەرتەدى، Enter نەمەسە بوس ورىن پەرنەسى ورنالاستىرادى، Escape باس تارتادى.',
  grabbed: '{label} ۇستالدى: {row}-جول، {column}-باعان.',
  moved: '{label} جىلجىتىلدى: {row}-جول، {column}-باعان.',
  resized: '{label} ولشەمى وزگەرتىلدى: {width} × {height}.',
  dropped: '{label} ورنالاستىرىلدى: {row}-جول، {column}-باعان.',
  cancelled: '{label} بۇرىنعى ورنىنا قايتارىلدى: {row}-جول، {column}-باعان.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'الدىن الا قاراۋ',
  close: 'جابۋ',
  previous: 'الدىڭعى',
  next: 'كەلەسى',
  zoomIn: 'ۇلكەيتۋ',
  zoomOut: 'كىشىرەيتۋ',
  rotateLeft: 'سولعا بۇرۋ',
  rotateRight: 'وڭعا بۇرۋ',
  flipHorizontal: 'كولدەنەڭىنەن اۋدارۋ',
  flipVertical: 'تىگىنەن اۋدارۋ',
  reset: 'باستاپقى كۇيىنە قايتارۋ',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'ٴساتتى',
  error: 'قاتە',
  info: 'اقپارات',
  warning: 'ەسكەرتۋ',
  notFound: 'بەت تابىلمادى',
  forbidden: 'كىرۋگە تىيىم سالىنعان',
  serverError: 'سەرۆەر قاتەسى',
});
