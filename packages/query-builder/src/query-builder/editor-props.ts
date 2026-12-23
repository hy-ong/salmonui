// Routing of `editorProps.value` to the built-in value editors.

/**
 * The non-DOM props of each built-in value editor, keyed by the editors that
 * take them (t TextField, n NumberField, d DateField, b Checkbox, s Select,
 * c Combobox). `editorProps.value` is shared by every editor; a prop listed
 * here reaches only its editors, so `clearable` or `searchable` never lands
 * on a DateField or Checkbox element. Other keys (DOM, `aria-*`, `data-*`)
 * reach every editor. tests/types/query-builder.test-d.tsx keeps the table
 * equal to the editors' prop types.
 */
export const EDITOR_PROPS = {
  tnbsc: 'classNames hasFeedback normalize preserve tooltip validation',
  tnsc: 'clearable endAdornment startAdornment variant warning',
  tn: 'endAddon onEnterPress startAddon',
  tndbsc: 'description errorMessage invalid localeText',
  tndsc: 'fullWidth onValueChange',
  tnb: 'validateOn',
  t: 'count defaultRevealed onRevealedChange renderRevealIcon requiredMark reveal revealed showCount trim',
  n: 'clampBehavior currency decimals decrementIcon formatOptions formatValue incrementIcon incrementOnWheel keyboard onStep parseValue restrictDecimals showStepper stepperPlacement stringMode',
  nd: 'format',
  ndsc: 'locale',
  d: 'firstDayOfWeek granularity hourCycle inputFormats isDateDisabled parse placeholderValue strict timeZone weekRule',
  b: 'indeterminate labelPlacement onCheckedChange',
  sc: 'closeOnSelect debounce defaultOpen getChipProps getItemGroup getItemIcon getItemLabel getItemProps getItemValue groupSelection hideSelected highlightMatches icons ignoreAccents indicator isItemDisabled loading matchCase matchTriggerWidth maxResults maxSelected maxVisibleItems maxVisibleValues minSearchLength onLoadError onOpenChange onPopupScroll onScrollToEnd placement popupFooter popupHeader popupMode query renderChip renderEmpty renderError renderGroupHeader renderItem renderLoading renderMoreValues renderValue searchFields searchOperator searchSort selectedItems showSelectAll styles valueSeparator virtualization',
  s: 'onSearchChange searchPlaceholder searchable valueDisplay',
  c: 'autoHighlight autofill columns commitOnBlur creatable defaultInputValue gridLines inputValue maxChipLength onCreateItem onInputChange openOnClick rowHeight showTrigger sorting striped tokenSeparators',
} as const;

const OWNERS = new Map(Object.entries(EDITOR_PROPS).flatMap(([kinds, names]) => names.split(' ').map((n) => [n, kinds] as const)));

/** The `editorProps.value` entries the editor `kind` (a letter of EDITOR_PROPS) takes. */
export const propsOf = (extra: Readonly<Record<string, unknown>> | undefined, kind: string): Readonly<Record<string, unknown>> | undefined =>
  extra && Object.fromEntries(Object.entries(extra).filter(([k]) => OWNERS.get(k)?.includes(kind) ?? true));
