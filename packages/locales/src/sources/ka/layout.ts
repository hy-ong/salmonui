// Georgian (Mkhedruli) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'მონაცემები არ არის',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'ზომის შეცვლა',
  collapsePane: 'ჩაკეცვა',
  expandPane: 'გაშლა',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'პანელი',
  instructions: 'პანელის ასაღებად დააჭირეთ Enter-ს ან ჰარის კლავიშს. გადასატანად გამოიყენეთ ისრიანი კლავიშები, ზომის შესაცვლელად – Shift და ისრიანი კლავიშები, დასადებად – Enter ან ჰარის კლავიში, გასაუქმებლად – Escape.',
  grabbed: 'აღებულია: {label}. მწკრივი {row}, სვეტი {column}.',
  moved: 'გადატანილია: {label}. მწკრივი {row}, სვეტი {column}.',
  resized: '{label}: ახალი ზომა {width} × {height}.',
  dropped: 'დადებულია: {label}. მწკრივი {row}, სვეტი {column}.',
  cancelled: 'დაბრუნებულია: {label}. მწკრივი {row}, სვეტი {column}.',
});
