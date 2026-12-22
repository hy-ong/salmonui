// Khmer text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'ចម្លង',
  copied: 'បានចម្លង',
  expand: 'ពន្លាត',
  collapse: 'បត់',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'គ្មានទិន្នន័យ',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'ប្ដូរទំហំ',
  collapsePane: 'បត់',
  expandPane: 'ពន្លាត',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'ផ្ទាំង',
  instructions: 'ចុច Enter ឬ Space ដើម្បីលើកផ្ទាំងឡើង។ ប្រើគ្រាប់ចុចព្រួញដើម្បីផ្លាស់ទី, Shift ជាមួយគ្រាប់ចុចព្រួញដើម្បីប្ដូរទំហំ, Enter ឬ Space ដើម្បីទម្លាក់, Escape ដើម្បីបោះបង់។',
  grabbed: 'បានលើក {label} ឡើងនៅជួរដេកទី {row}, ជួរឈរទី {column}។',
  moved: 'បានផ្លាស់ទី {label} ទៅជួរដេកទី {row}, ជួរឈរទី {column}។',
  resized: 'បានប្ដូរទំហំ {label} ទៅ {width} × {height}។',
  dropped: 'បានទម្លាក់ {label} នៅជួរដេកទី {row}, ជួរឈរទី {column}។',
  cancelled: 'បានដាក់ {label} ត្រឡប់ទៅជួរដេកទី {row}, ជួរឈរទី {column} វិញ។',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'មើលជាមុន',
  close: 'បិទ',
  previous: 'មុន',
  next: 'បន្ទាប់',
  zoomIn: 'ពង្រីក',
  zoomOut: 'បង្រួម',
  rotateLeft: 'បង្វិលទៅឆ្វេង',
  rotateRight: 'បង្វិលទៅស្ដាំ',
  flipHorizontal: 'ត្រឡប់ផ្ដេក',
  flipVertical: 'ត្រឡប់បញ្ឈរ',
  reset: 'កំណត់ឡើងវិញ',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'ជោគជ័យ',
  error: 'កំហុស',
  info: 'ព័ត៌មាន',
  warning: 'ការព្រមាន',
  notFound: 'រកមិនឃើញទំព័រ',
  forbidden: 'ការចូលប្រើត្រូវបានបដិសេធ',
  serverError: 'កំហុសម៉ាស៊ីនមេ',
});
