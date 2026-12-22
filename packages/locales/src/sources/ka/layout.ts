// Georgian (Mkhedruli) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'კოპირება',
  copied: 'კოპირებულია',
  expand: 'გაშლა',
  collapse: 'ჩაკეცვა',
});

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

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'გადახედვა',
  close: 'დახურვა',
  previous: 'წინა',
  next: 'შემდეგი',
  zoomIn: 'გადიდება',
  zoomOut: 'დაპატარავება',
  rotateLeft: 'მარცხნივ შემობრუნება',
  rotateRight: 'მარჯვნივ შემობრუნება',
  flipHorizontal: 'ჰორიზონტალური ასახვა',
  flipVertical: 'ვერტიკალური ასახვა',
  reset: 'საწყისი მდგომარეობა',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'წარმატება',
  error: 'შეცდომა',
  info: 'ინფორმაცია',
  warning: 'გაფრთხილება',
  notFound: 'გვერდი ვერ მოიძებნა',
  forbidden: 'წვდომა უარყოფილია',
  serverError: 'სერვერის შეცდომა',
});
