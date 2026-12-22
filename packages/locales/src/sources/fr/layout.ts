// fr text of the @salmonui/layout families (see ../fr.ts).

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Copier',
  copied: 'Copié',
  expand: 'Développer',
  collapse: 'Réduire',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Redimensionner',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panneau',
  instructions: 'Appuyez sur Entrée ou Espace pour saisir le panneau. Les touches fléchées le déplacent, Maj et les touches fléchées le redimensionnent, Entrée ou Espace le dépose, Échap annule.',
  grabbed: 'Panneau saisi : {label}, ligne {row}, colonne {column}.',
  moved: 'Panneau déplacé : {label}, ligne {row}, colonne {column}.',
  resized: 'Panneau redimensionné : {label}, {width} sur {height}.',
  dropped: 'Panneau déposé : {label}, ligne {row}, colonne {column}.',
  cancelled: 'Panneau remis à sa place : {label}, ligne {row}, colonne {column}.',
});
