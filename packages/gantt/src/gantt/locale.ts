// `localeText` of the Gantt: the Data Grid message
// format (`{param}` placeholders, plural forms), English defaults. Grid-pane
// strings stay in the Data Grid catalog (`DATA_GRID_DEFAULT_LOCALE_TEXT`);
// `localeText.grid` passes overrides to it.

import type { LocaleMessage } from '@salmonui/core/internal/dates/index';
import type { DataGridLocaleText } from '@salmonui/data-grid';

const DEFAULTS = {
  label: 'Gantt chart',
  chart: 'Timeline',
  // Adaptive pane switch.
  gridPane: 'Tasks',
  paneSwitch: 'View',
  // Columns.
  columnId: 'ID',
  columnTitle: 'Task name',
  columnStart: 'Start',
  columnEnd: 'Finish',
  columnDuration: 'Duration',
  columnProgress: 'Progress',
  columnPredecessors: 'Predecessors',
  columnResources: 'Resources',
  columnWork: 'Work',
  columnTaskType: 'Task type',
  columnNotes: 'Notes',
  columnBaselineStart: 'Baseline start',
  columnBaselineEnd: 'Baseline finish',
  columnWbs: 'WBS',
  columnWbsPredecessors: 'WBS predecessors',
  columnSerialNumber: 'S.No',
  // Units.
  minute: { one: '{count} minute', other: '{count} minutes' },
  hour: { one: '{count} hour', other: '{count} hours' },
  day: { one: '{count} day', other: '{count} days' },
  minuteUnits: 'm,min,mins,minute,minutes',
  hourUnits: 'h,hr,hrs,hour,hours',
  dayUnits: 'd,day,days',
  fixedUnit: 'Fixed units',
  fixedWork: 'Fixed work',
  fixedDuration: 'Fixed duration',
  // Toolbar.
  add: 'Add',
  edit: 'Edit',
  update: 'Update',
  delete: 'Delete',
  cancel: 'Cancel',
  expandAll: 'Expand all',
  collapseAll: 'Collapse all',
  search: 'Search',
  previousTimeSpan: 'Previous time span',
  nextTimeSpan: 'Next time span',
  zoomIn: 'Zoom in',
  zoomOut: 'Zoom out',
  zoomToFit: 'Zoom to fit',
  indent: 'Indent',
  outdent: 'Outdent',
  criticalPath: 'Critical path',
  excelExport: 'Excel export',
  csvExport: 'CSV export',
  pdfExport: 'PDF export',
  undo: 'Undo',
  redo: 'Redo',
  toolbar: 'Gantt toolbar',
  // Context menu.
  taskInformation: 'Task information',
  deleteTask: 'Delete task',
  addAbove: 'Add above',
  addBelow: 'Add below',
  addChild: 'Add child',
  addMilestone: 'Add milestone',
  convertToTask: 'Convert to task',
  convertToMilestone: 'Convert to milestone',
  deleteDependency: 'Delete dependency',
  splitTask: 'Split task',
  mergeTask: 'Merge task',
  // Dialog.
  addTaskTitle: 'Add task',
  editTaskTitle: 'Edit task',
  general: 'General',
  dependency: 'Dependency',
  resources: 'Resources',
  notes: 'Notes',
  segments: 'Segments',
  save: 'Save',
  newTask: 'New task',
  dependencyType: 'Type',
  lag: 'Lag',
  predecessor: 'Predecessor',
  addDependency: 'Add dependency',
  removeDependency: 'Remove',
  unit: 'Unit (%)',
  segmentStart: 'Start',
  segmentEnd: 'End',
  milestone: 'Milestone',
  manual: 'Manually scheduled',
  fs: 'Finish to start',
  ss: 'Start to start',
  ff: 'Finish to finish',
  sf: 'Start to finish',
  required: 'This field is required.',
  endBeforeStart: 'The finish must not be before the start.',
  // Validation.
  conflictTitle: 'Dependency conflict',
  conflictMessage: { one: 'This change breaks the dependency of "{task}" on "{predecessor}".', other: 'This change breaks {count} dependencies.' },
  conflictMove: 'Keep the link and move the task',
  conflictRemoveLink: 'Remove the link and move the task',
  conflictCancel: 'Cancel, keep the existing link',
  deleteConfirmTitle: 'Delete tasks',
  deleteConfirm: { one: 'Delete the selected task?', other: 'Delete {count} tasks?' },
  // Chart.
  taskbarLabel: '{title}, {start} to {end}, {progress}% complete',
  milestoneLabel: '{title}, milestone on {start}',
  parentLabel: '{title}, summary task, {start} to {end}, {progress}% complete',
  unscheduledLabel: '{title}, not scheduled',
  dependsOn: 'depends on {list}',
  critical: 'critical',
  // The name of a task bar with predecessors ({label}: its name so far, {dependsOn}: the `dependsOn` text, {list})
  // and of a critical one ({critical}: the `critical` text).
  dependentLabel: '{label}, {dependsOn}',
  criticalLabel: '{label}, {critical}',
  overAllocated: 'Over-allocated',
  unassigned: 'Unassigned',
  resourceLabel: { one: '{title}, {count} task', other: '{title}, {count} tasks' },
  today: 'Today',
  baseline: 'Baseline',
  connectorLabel: '{from} to {to}, {type}',
  resizeStart: 'Resize start',
  resizeEnd: 'Resize end',
  progressHandle: 'Progress',
  connectStart: 'Link from start',
  connectEnd: 'Link from finish',
  splitter: 'Resize panes',
  showGrid: 'Grid',
  showChart: 'Chart',
  panes: 'Panes',
  loading: 'Loading',
  tooltipStart: 'Start',
  tooltipEnd: 'Finish',
  tooltipDuration: 'Duration',
  tooltipProgress: 'Progress',
  tooltipLag: 'Lag',
  // A tooltip line (the text before {value} is the styled label) and the baseline title ({value}: the task).
  tooltipLine: '{label}: {value}',
  editAnnouncement: '{title} moved to {start} to {end}',
} as const satisfies Record<string, LocaleMessage>;

export type GanttLocaleKey = keyof typeof DEFAULTS;

export type GanttLocaleText = Partial<Readonly<Record<GanttLocaleKey, LocaleMessage>>> & {
  /** Grid pane overrides (Data Grid catalog). */
  readonly grid?: DataGridLocaleText;
};

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly gantt?: GanttLocaleText | undefined;
  }
}

/** English defaults. */
export const GANTT_DEFAULT_LOCALE_TEXT: Readonly<Record<GanttLocaleKey, LocaleMessage>> = Object.freeze(DEFAULTS);
