// fr text of the @salmonui/dropdowns families (see ../fr.ts).

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'Aucun résultat trouvé',
  noData: 'Aucune option',
  loading: 'Chargement en cours…',
  loadError: 'Échec de la requête',
  retry: 'Réessayer',
  selectAll: 'Tout sélectionner',
  deselectAll: 'Tout désélectionner',
  clear: 'Effacer',
  removeValue: (label: string): string => `Retirer ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    `${count} ${plural === 'one' ? 'élément sélectionné' : plural === 'many' ? 'd’éléments sélectionnés' : 'éléments sélectionnés'}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    count === 0 ? 'Aucun résultat' : `${count} ${plural === 'one' ? 'résultat' : plural === 'many' ? 'de résultats' : 'résultats'}`,
  limitReached: (max: number): string => `Limite de sélection atteinte : ${max}`,
  search: 'Rechercher',
  close: 'Fermer',
  toggle: 'Afficher les options',
  selectedValues: 'Valeurs sélectionnées',
  create: (text: string): string => `Ajouter « ${text} »`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Chargement en cours…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Aucun élément',
  noResults: 'Aucun résultat trouvé',
  loading: 'Chargement en cours…',
  loadError: 'Les éléments n’ont pas pu être chargés',
  retry: 'Réessayer',
  searchLabel: 'Rechercher',
  selectAll: 'Tout sélectionner',
  resultCount: /* @__PURE__ */ Object.freeze({ zero: 'Aucun résultat', one: '{count} résultat', many: '{count} de résultats', other: '{count} résultats' }),
  selectionLimit: 'Limite de sélection atteinte : {max}',
  moved: 'Nouvelle position : {label}, {position} sur {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Suggestions',
  noResults: 'Aucun résultat',
  loading: 'Chargement en cours…',
  loadError: 'Les suggestions n’ont pas pu être chargées',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Disponibles',
  targetList: 'Sélectionnés',
  moveToTarget: 'Déplacer vers la sélection',
  moveToSource: 'Remettre dans les éléments disponibles',
  remove: 'Retirer {label}',
  selectAll: 'Tout sélectionner',
  searchLabel: 'Rechercher',
  noData: 'Aucun élément',
  noResults: 'Aucun résultat trouvé',
  previousPage: 'Page précédente',
  nextPage: 'Page suivante',
});
