// Kazakh (Cyrillic script) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Көшіру',
  copied: 'Көшірілді',
  expand: 'Жаю',
  collapse: 'Жию',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Өлшемін өзгерту',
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
