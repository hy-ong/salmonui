// pt text of the @salmonui/navigation families (see ../pt.ts).

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Paginação',
  firstPage: 'Primeira página',
  previousPage: 'Página anterior',
  nextPage: 'Próxima página',
  lastPage: 'Última página',
  previousPages: 'Páginas anteriores',
  nextPages: 'Próximas páginas',
  pageButton: 'Página {page}',
  pageLabel: '',
  pagerInfo: 'Página {page} de {pageCount}',
  pagerInfoUnknown: 'Página {page}',
  pagerItems: { one: '({count} item)', many: '({count} de itens)', other: '({count} itens)' },
  pageSize: 'Itens por página',
  allItems: 'Todos',
  goToPage: 'Ir para a página',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Trilha de navegação',
  ellipsis: 'Mostrar itens ocultos da trilha de navegação',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'carrossel',
  slide: 'slide',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} de ${total}` : `${index} de ${total}`),
  previous: 'Slide anterior',
  next: 'Próximo slide',
  play: 'Iniciar apresentação automática',
  pause: 'Parar apresentação automática',
  indicators: 'Escolher slide a exibir',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Slide ${index}: ${label}` : `Slide ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Barra lateral',
  toggle: 'Mostrar ou ocultar barra lateral',
  collapse: 'Recolher barra lateral',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Opcional',
  invalid: 'Erro',
  completed: 'Etapa concluída',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Rolar guias para trás',
  scrollForward: 'Rolar guias para a frente',
  moreTabs: 'Mais guias',
  close: 'Fechar',
  addTab: 'Adicionar guia',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Mais',
  scrollBack: 'Rolar para trás',
  scrollForward: 'Rolar para a frente',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Carregando…',
  loadError: 'Falha ao carregar',
  retry: 'Tentar novamente',
  rename: 'Renomear {label}',
  moved: { '=1': 'Item movido: {label}', one: '{count} item movido', many: '{count} de itens movidos', other: '{count} itens movidos' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Principal',
});
