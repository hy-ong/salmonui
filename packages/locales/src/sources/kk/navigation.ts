// Kazakh (Cyrillic script) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Беттер бойынша шарлау',
  firstPage: 'Бірінші бет',
  previousPage: 'Алдыңғы бет',
  nextPage: 'Келесі бет',
  lastPage: 'Соңғы бет',
  previousPages: 'Алдыңғы беттер',
  nextPages: 'Келесі беттер',
  pageButton: '{page}-бет',
  pageLabel: '',
  pagerInfo: '{page}-бет, барлығы {pageCount} бет',
  pagerInfoUnknown: '{page}-бет',
  pagerItems: '({count} элемент)',
  pageSize: 'Беттегі элементтер саны',
  allItems: 'Барлығы',
  goToPage: 'Бетке өту',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Навигация тізбегі',
  ellipsis: 'Навигация тізбегінің жасырын бөлігін көрсету',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'карусель',
  slide: 'слайд',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'Алдыңғы слайд',
  next: 'Келесі слайд',
  play: 'Автоматты слайд көрсетілімін бастау',
  pause: 'Автоматты слайд көрсетілімін тоқтату',
  indicators: 'Көрсетілетін слайдты таңдау',
  indicator: (index: number, _total: number, label?: string): string => (label ? `${index}-слайд: ${label}` : `${index}-слайд`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Бүйірлік тақта',
  toggle: 'Бүйірлік тақтаны көрсету немесе жасыру',
  collapse: 'Бүйірлік тақтаны жию',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Міндетті емес',
  invalid: 'Қате',
  completed: 'Аяқталды',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Қойындыларды артқа айналдыру',
  scrollForward: 'Қойындыларды алға айналдыру',
  moreTabs: 'Басқа қойындылар',
  close: 'Жабу',
  addTab: 'Қойынды қосу',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Тағы',
  scrollBack: 'Артқа айналдыру',
  scrollForward: 'Алға айналдыру',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Жүктелуде…',
  loadError: 'Жүктеу мүмкін болмады',
  retry: 'Қайталап көру',
  rename: 'Атауын өзгерту: {label}',
  moved: { one: '{label} жылжытылды', other: '{count} элемент жылжытылды' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Негізгі',
});
