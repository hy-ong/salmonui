// European Portuguese text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Paginação',
  firstPage: 'Primeira página',
  previousPage: 'Página anterior',
  nextPage: 'Página seguinte',
  lastPage: 'Última página',
  previousPages: 'Páginas anteriores',
  nextPages: 'Páginas seguintes',
  pageButton: 'Página {page}',
  pageLabel: '',
  pagerInfo: 'Página {page} de {pageCount}',
  pagerInfoUnknown: 'Página {page}',
  pagerItems: { one: '(1 item)', many: '({count} de itens)', other: '({count} itens)' },
  pageSize: 'Itens por página',
  allItems: 'Todos',
  goToPage: 'Ir para a página',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Caminho de navegação',
  ellipsis: 'Mostrar os níveis ocultos do caminho',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'carrossel',
  slide: 'diapositivo',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} de ${total}` : `${index} de ${total}`),
  previous: 'Diapositivo anterior',
  next: 'Diapositivo seguinte',
  play: 'Iniciar a apresentação automática',
  pause: 'Parar a apresentação automática',
  indicators: 'Escolher o diapositivo a apresentar',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Diapositivo ${index}: ${label}` : `Diapositivo ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Barra lateral',
  toggle: 'Mostrar ou ocultar a barra lateral',
  collapse: 'Recolher a barra lateral',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Opcional',
  invalid: 'Erro',
  completed: 'Concluído',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Deslocar os separadores para trás',
  scrollForward: 'Deslocar os separadores para a frente',
  moreTabs: 'Mais separadores',
  close: 'Fechar',
  addTab: 'Adicionar separador',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Mais',
  scrollBack: 'Deslocar para trás',
  scrollForward: 'Deslocar para a frente',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'A carregar…',
  loadError: 'Não foi possível carregar',
  retry: 'Tentar novamente',
  rename: 'Mudar o nome de {label}',
  moved: { one: 'Item movido: {label}', many: '{count} de itens movidos', other: '{count} itens movidos' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Navegação principal',
});
