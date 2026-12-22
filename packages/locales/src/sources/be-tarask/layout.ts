// Belarusian (Taraškievica) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Капіяваць',
  copied: 'Скапіявана',
  expand: 'Разгарнуць',
  collapse: 'Згарнуць',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Зьмяніць памер',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'панэль',
  instructions:
    'Націсьніце Enter ці прагал, каб узяць панэль. Клявішы са стрэлкамі перасоўваюць яе, Shift і клявішы са стрэлкамі зьмяняюць памер, Enter ці прагал адпускае панэль, Escape скасоўвае дзеяньне.',
  grabbed: 'Узята: {label}. Радок {row}, слупок {column}.',
  moved: 'Перанесена: {label}. Радок {row}, слупок {column}.',
  resized: 'Памер зьменены: {label}. {width} × {height}.',
  dropped: 'Адпушчана: {label}. Радок {row}, слупок {column}.',
  cancelled: 'Вернута на месца: {label}. Радок {row}, слупок {column}.',
});
