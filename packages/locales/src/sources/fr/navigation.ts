// fr text of the @salmonui/navigation families (see ../fr.ts).

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Pagination',
  firstPage: 'Première page',
  previousPage: 'Page précédente',
  nextPage: 'Page suivante',
  lastPage: 'Dernière page',
  previousPages: 'Pages précédentes',
  nextPages: 'Pages suivantes',
  pageButton: 'Page {page}',
  pageLabel: '',
  pagerInfo: 'Page {page} sur {pageCount}',
  pagerInfoUnknown: 'Page {page}',
  pagerItems: { one: '({count} élément)', many: '({count} d’éléments)', other: '({count} éléments)' },
  pageSize: 'Éléments par page',
  allItems: 'Tous',
  goToPage: 'Aller à la page',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Fil d’Ariane',
  ellipsis: 'Afficher les éléments masqués du fil d’Ariane',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'carrousel',
  slide: 'diapositive',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} sur ${total}` : `${index} sur ${total}`),
  previous: 'Diapositive précédente',
  next: 'Diapositive suivante',
  play: 'Démarrer le défilement automatique',
  pause: 'Arrêter le défilement automatique',
  indicators: 'Choisir la diapositive à afficher',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Diapositive ${index} : ${label}` : `Diapositive ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Barre latérale',
  toggle: 'Afficher/masquer la barre latérale',
  collapse: 'Réduire la barre latérale',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Facultatif',
  invalid: 'Erreur',
  completed: 'Terminé',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Faire défiler les onglets vers l’arrière',
  scrollForward: 'Faire défiler les onglets vers l’avant',
  moreTabs: 'Plus d’onglets',
  close: 'Fermer',
  addTab: 'Ajouter un onglet',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Plus',
  scrollBack: 'Faire défiler vers l’arrière',
  scrollForward: 'Faire défiler vers l’avant',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Chargement en cours…',
  loadError: 'Échec du chargement',
  retry: 'Réessayer',
  rename: 'Renommer {label}',
  moved: { one: 'Déplacement effectué : {label}', many: '{count} d’éléments déplacés', other: '{count} éléments déplacés' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Menu principal',
});
