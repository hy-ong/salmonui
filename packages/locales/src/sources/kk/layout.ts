// Kazakh (Cyrillic script) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Көшіру',
  copied: 'Көшірілді',
  expand: 'Жаю',
  collapse: 'Жию',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Деректер жоқ',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Өлшемін өзгерту',
  collapsePane: 'Жию',
  expandPane: 'Жаю',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'панель',
  instructions: 'Панельді ұстау үшін Enter немесе бос орын пернесін басыңыз. Көрсеткі пернелер оны жылжытады, Shift және көрсеткі пернелер өлшемін өзгертеді, Enter немесе бос орын пернесі орналастырады, Escape бас тартады.',
  grabbed: '{label} ұсталды: {row}-жол, {column}-баған.',
  moved: '{label} жылжытылды: {row}-жол, {column}-баған.',
  resized: '{label} өлшемі өзгертілді: {width} × {height}.',
  dropped: '{label} орналастырылды: {row}-жол, {column}-баған.',
  cancelled: '{label} бұрынғы орнына қайтарылды: {row}-жол, {column}-баған.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Алдын ала қарау',
  close: 'Жабу',
  previous: 'Алдыңғы',
  next: 'Келесі',
  zoomIn: 'Үлкейту',
  zoomOut: 'Кішірейту',
  rotateLeft: 'Солға бұру',
  rotateRight: 'Оңға бұру',
  flipHorizontal: 'Көлденеңінен аудару',
  flipVertical: 'Тігінен аудару',
  reset: 'Бастапқы күйіне қайтару',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Сәтті',
  error: 'Қате',
  info: 'Ақпарат',
  warning: 'Ескерту',
  notFound: 'Бет табылмады',
  forbidden: 'Кіруге тыйым салынған',
  serverError: 'Сервер қатесі',
});
