// Belarusian text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Капіраваць',
  copied: 'Скапіравана',
  expand: 'Разгарнуць',
  collapse: 'Згарнуць',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Няма даных',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Змяніць памер',
  collapsePane: 'Згарнуць',
  expandPane: 'Разгарнуць',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'панэль',
  instructions:
    'Націсніце Enter або прабел, каб узяць панэль. Клавішы са стрэлкамі перамяшчаюць яе, Shift і клавішы са стрэлкамі змяняюць памер, Enter або прабел адпускае панэль, Escape скасоўвае дзеянне.',
  grabbed: 'Узята: {label}. Радок {row}, слупок {column}.',
  moved: 'Перамешчана: {label}. Радок {row}, слупок {column}.',
  resized: 'Памер зменены: {label}. {width} × {height}.',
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
  flipVertical: 'Адлюстраваць па вертыкалі',
  reset: 'Скінуць',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Поспех',
  error: 'Памылка',
  info: 'Інфармацыя',
  warning: 'Папярэджанне',
  notFound: 'Старонка не знойдзена',
  forbidden: 'Доступ забаронены',
  serverError: 'Памылка сервера',
});
