// Belarusian (Taraškievica) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Капіяваць',
  copied: 'Скапіявана',
  expand: 'Разгарнуць',
  collapse: 'Згарнуць',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Няма зьвестак',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Зьмяніць памер',
  collapsePane: 'Згарнуць',
  expandPane: 'Разгарнуць',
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

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Папярэдні прагляд',
  close: 'Закрыць',
  previous: 'Назад',
  next: 'Далей',
  zoomIn: 'Павялічыць',
  zoomOut: 'Паменшыць',
  rotateLeft: 'Павярнуць улева',
  rotateRight: 'Павярнуць управа',
  flipHorizontal: 'Адлюстраваць па гарызанталі',
  flipVertical: 'Адлюстраваць па вэртыкалі',
  reset: 'Скінуць',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Посьпех',
  error: 'Памылка',
  info: 'Інфармацыя',
  warning: 'Папярэджаньне',
  notFound: 'Старонка ня знойдзеная',
  forbidden: 'Доступ забаронены',
  serverError: 'Памылка сэрвэра',
});
