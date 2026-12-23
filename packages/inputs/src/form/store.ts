// The values of a `Form` that holds them, and the form instance over them.
// One immutable tree keyed by name paths; fields read their path through
// `useFormControl`, so a change renders only the fields it touches. The
// mounted `Form` is the store's host: rules, errors, submit and scrolling go
// through its field entries, the same ones a native submit uses.

import { warnOnce } from '@salmonui/core/internal/dev';
import type { FieldBinding, FieldEntry, FormValueStore, ValidationErrors } from '@salmonui/core/internal/field/context';
import { deletePath, getPath, hasPath, isWithin, mergePaths, setPath } from '@salmonui/core/internal/field/path';
import type { FieldData, FieldErrors, FormInstance, FormPartial, FormScrollOptions, FormValidateOptions } from './types.js';

const NONE: readonly string[] = Object.freeze([]);
const STORE = Symbol('salmon.form');

/** What the mounted `Form` gives its store. */
export interface FormHost {
  readonly element: () => HTMLFormElement | null;
  readonly entries: ReadonlySet<FieldEntry>;
  /** Runs the rules of the fields `match` accepts; the failing ones in form order. */
  readonly validate: (match: (name: string) => boolean, quiet: boolean) => Promise<readonly FieldErrors[]>;
  readonly preserve: () => boolean;
  readonly valuesChanged: (changed: object) => void;
  readonly fieldsChanged: (names: readonly string[]) => void;
}

/** Rejection of `validateFields`. */
export class FormValidationError<Values extends object = Record<string, unknown>> extends Error {
  override readonly name = 'FormValidationError';
  readonly values: Values;
  readonly errorFields: readonly FieldErrors[];
  /** A later `validateFields` call started before this one ended. */
  readonly outOfDate: boolean;
  constructor(values: Values, errorFields: readonly FieldErrors[], outOfDate: boolean) {
    super(errorFields[0]?.errors[0] ?? 'Validation failed');
    this.values = values;
    this.errorFields = errorFields;
    this.outOfDate = outOfDate;
  }
}

/** Scrolls to `element` and focuses it. */
export function revealElement(element: HTMLElement | null, options: FormScrollOptions | undefined, focusByDefault: boolean): void {
  if (!element) return;
  const { focus = focusByDefault, ...scroll } = options ?? {};
  element.scrollIntoView({ block: 'nearest', ...scroll });
  if (focus) element.focus({ preventScroll: true });
}

const same = (a: unknown, b: unknown): boolean => Object.is(a, b) || (Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((v, i) => Object.is(v, b[i])));

export class FormStore implements FormValueStore {
  host: FormHost | null = null;
  /** Counts value and status changes. */
  version = 0;
  readonly instance: FormInstance;
  private values: object = {};
  private initials: object = {};
  private readonly bindings = new Map<string, Set<FieldBinding>>();
  private readonly lists = new Map<string, readonly unknown[]>();
  private readonly listeners = new Set<() => void>();
  private readonly keys = new WeakMap<readonly unknown[], readonly number[]>();
  private nextKey = 0;
  /** The server errors of the form, the values when they arrived and the keys of the rows added since. */
  private arrival: { readonly errors: ValidationErrors | undefined; values: object; readonly added: Set<number> } = { errors: undefined, values: {}, added: new Set() };
  private queued = false;
  private run = 0;

  constructor() {
    this.instance = Object.assign(createInstance(this), { [STORE]: this });
  }

  readonly subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => void this.listeners.delete(listener);
  };

  emit(): void {
    this.version++;
    for (const listener of [...this.listeners]) listener();
  }

  /** Emits after the current render or effect phase, once. */
  private emitLater(): void {
    if (this.queued) return;
    this.queued = true;
    queueMicrotask(() => {
      this.queued = false;
      this.emit();
    });
  }

  readonly has = (name: string): boolean => hasPath(this.values, name);

  /** The stored value, else what the mounted field starts with. */
  readonly get = (name: string): unknown => {
    if (this.has(name)) return getPath(this.values, name);
    let empty: unknown;
    for (const binding of this.bindings.get(name) ?? []) {
      if (binding.initial !== undefined) return binding.initial;
      empty ??= binding.empty;
    }
    return empty;
  };

  readonly all = (): object => this.fieldsValue(true);

  /** Row fields of a list that got shorter stay bound until they unmount. */
  private outside(name: string): boolean {
    for (const list of this.lists.keys()) {
      if (!name.startsWith(`${list}.`)) continue;
      const rows = this.get(list);
      if (Number(name.slice(list.length + 1).split('.', 1)[0]) >= (Array.isArray(rows) ? rows.length : 0)) return true;
    }
    return false;
  }

  /** The mounted fields' values; `true`: every stored one too; or the given names. */
  fieldsValue(names?: true | readonly string[]): object {
    let out: object = names === true ? this.values : {};
    // Lists before their row fields.
    for (const name of Array.isArray(names) ? (names as readonly string[]) : [...this.bindings.keys()].sort()) {
      if (names !== true || !this.has(name)) if (!this.outside(name)) out = setPath(out, name, this.get(name));
    }
    return out;
  }

  /** Called while the `Form` renders for the first time: values already set win. */
  init(initials: object | undefined): void {
    if (!initials) return;
    this.initials = initials;
    this.values = mergePaths(initials, this.values, this.copied);
    this.emitLater();
  }

  /** Later `initialValues` apply to the next reset. */
  setInitials(initials: object | undefined): void {
    this.initials = initials ?? {};
  }

  /** Called while a `FormList` renders for the first time. */
  initList(name: string, rows: readonly unknown[]): void {
    this.lists.set(name, rows);
    if (!this.has(name)) {
      this.values = setPath(this.values, name, rows, this.copied);
      this.emitLater();
    }
    // Server errors that arrived before the list count its first rows.
    const origin = this.arrivedAs(name);
    if (origin !== null && !hasPath(this.arrival.values, origin)) this.arrival.values = setPath(this.arrival.values, origin, this.get(name), this.copied);
  }

  /** Called while the `Form` renders new `validationErrors`: their names count the rows as they are now. */
  receive(errors: ValidationErrors | undefined): void {
    if (errors !== this.arrival.errors) this.arrival = { errors, values: this.values, added: new Set() };
  }

  readonly arrivedAs = (name: string): string | null => {
    let now: unknown = this.values;
    let then: unknown = this.arrival.values;
    const path: string[] = [];
    for (const part of name.split('.')) {
      let origin = part;
      const key = Array.isArray(now) ? this.keys.get(now)?.[Number(part)] : undefined;
      if (key !== undefined) {
        if (this.arrival.added.has(key)) return null;
        const index = Array.isArray(then) ? this.keys.get(then)?.indexOf(key) : undefined;
        if (index !== undefined && index >= 0) origin = String(index);
      }
      path.push(origin);
      now = getPath(now, part);
      then = getPath(then, origin);
    }
    return path.join('.');
  };

  dropList(name: string): void {
    this.lists.delete(name);
  }

  private base(): object {
    let base = this.initials;
    for (const [name, rows] of this.lists) if (rows.length && !hasPath(base, name)) base = setPath(base, name, rows, this.copied);
    return base;
  }

  readonly bind = (name: string, binding: FieldBinding): (() => void) => {
    const set = this.bindings.get(name) ?? new Set<FieldBinding>();
    this.bindings.set(name, set);
    set.add(binding);
    this.emitLater();
    return () => {
      set.delete(binding);
      if (!set.size && this.bindings.get(name) === set) this.bindings.delete(name);
      if ((binding.preserve ?? this.host?.preserve()) === false) {
        // After the commit: a field that moved to another row, or a StrictMode remount, is bound again by then.
        queueMicrotask(() => {
          if (this.bindings.has(name)) return;
          this.values = deletePath(this.values, name, this.copied);
          this.emit();
        });
      }
    };
  };

  /** A copied array keeps the row keys of the one it replaces. */
  private readonly copied = (from: readonly unknown[], to: readonly unknown[]): void => {
    if (from !== to) this.keys.set(to, this.keysOf(from).slice(0, to.length));
  };

  /** One stable key per row. */
  keysOf(rows: readonly unknown[]): readonly number[] {
    const known = this.keys.get(rows) ?? [];
    if (known.length === rows.length) return known;
    const keys = known.slice(0, rows.length);
    while (keys.length < rows.length) keys.push(this.nextKey++);
    this.keys.set(rows, keys);
    return keys;
  }

  /** Replaces the rows of a list with their keys (`undefined`: a new row). */
  changeList(name: string, rows: readonly unknown[], keys: readonly (number | undefined)[]): void {
    this.values = setPath(this.values, name, rows);
    this.keys.set(
      rows,
      keys.map((key) => {
        if (key === undefined) this.arrival.added.add((key = this.nextKey++));
        return key;
      }),
    );
    this.changed(name);
  }

  readonly change = (name: string, value: unknown): void => {
    this.values = setPath(this.values, name, value, this.copied);
    this.changed(name);
  };

  private changed(name: string): void {
    for (const binding of this.bindings.get(name) ?? []) binding.touched = true;
    this.emit();
    this.host?.valuesChanged(setPath({}, name, this.get(name)));
    this.host?.fieldsChanged([name]);
  }

  readonly mirror = (name: string, value: unknown): void => {
    if (this.has(name) && same(getPath(this.values, name), value)) return;
    this.values = setPath(this.values, name, value, this.copied);
    this.emit();
  };

  /** Applies values that do not come from the user: the changed fields drop their errors. */
  private apply(next: object): void {
    const before = new Map([...this.bindings.keys()].map((name) => [name, this.get(name)] as const));
    this.values = next;
    const changed = new Set([...before].filter(([name, value]) => !Object.is(value, this.get(name))).map(([name]) => name));
    for (const entry of this.host?.entries ?? []) if (changed.has(entry.name())) entry.conceal(true);
    for (const name of changed) for (const binding of this.bindings.get(name) ?? []) binding.propose?.(this.get(name));
    this.emit();
  }

  set(name: string, value: unknown): void {
    this.apply(setPath(this.values, name, value, this.copied));
  }

  merge(patch: object): void {
    this.apply(mergePaths(this.values, patch, this.copied));
  }

  /** The native reset of the `Form` also restores the values. A field whose parent holds the value keeps it. */
  resetValues(): void {
    for (const set of this.bindings.values()) for (const binding of set) binding.touched = false;
    this.values = this.base();
    this.emit();
  }

  reset(names: readonly string[] | undefined): void {
    if (!names) {
      const form = this.host?.element();
      if (form) form.reset();
      else this.resetValues();
      return;
    }
    const base = this.base();
    let next = this.values;
    for (const name of names) {
      if (hasPath(base, name)) next = setPath(next, name, getPath(base, name));
      else {
        next = deletePath(next, name, this.copied);
        if (hasPath(next, name)) next = setPath(next, name, undefined, this.copied);
      }
    }
    const inside = (name: string): boolean => names.some((n) => isWithin(name, n));
    for (const [name, set] of this.bindings) if (inside(name)) for (const binding of set) binding.touched = false;
    this.apply(next);
    for (const entry of this.host?.entries ?? []) if (inside(entry.name())) entry.conceal(true);
  }

  touched(name: string): boolean {
    for (const [bound, set] of this.bindings) if (isWithin(bound, name)) for (const binding of set) if (binding.touched) return true;
    return false;
  }

  names(): readonly string[] {
    return [...this.bindings.keys()].filter((name) => !this.outside(name));
  }

  entry(name: string): FieldEntry | undefined {
    for (const entry of this.host?.entries ?? []) if (entry.name() === name) return entry;
    return undefined;
  }

  field(name: string): FieldData {
    const status = this.entry(name)?.status();
    return { name, value: this.get(name), touched: this.touched(name), validating: status?.validating ?? false, errors: status?.errors ?? NONE, warnings: status?.warnings ?? NONE };
  }

  setFields(fields: readonly Partial<FieldData>[]): void {
    for (const field of fields) {
      const name = field.name!;
      if ('value' in field) this.set(name, field.value);
      if (field.touched !== undefined) for (const binding of this.bindings.get(name) ?? []) binding.touched = field.touched;
    }
    // After the new values rendered, whose change clears the shown messages.
    queueMicrotask(() => {
      for (const { name, errors, warnings } of fields) {
        if (!errors && !warnings) continue;
        const entry = this.entry(name!);
        if (errors?.length || warnings?.length) entry?.mark(errors, warnings);
        else entry?.conceal(true);
      }
      this.emit();
    });
  }

  async validate(names: readonly string[] | undefined, options: FormValidateOptions | undefined): Promise<object> {
    const run = ++this.run;
    // Values set just before this call render first; the fields check what they show.
    await Promise.resolve();
    const host = this.connected();
    const match = (name: string): boolean => !names || names.some((n) => (options?.recursive ? isWithin(name, n) : name === n));
    const failed = (await host?.validate(match, options?.validateOnly === true)) ?? [];
    const values = this.fieldsValue(names);
    if (failed.length) throw new FormValidationError(values, failed, run !== this.run);
    return values;
  }

  connected(): FormHost | null {
    if (!this.host) warnOnce('form-instance', 'The form instance of useForm() is not connected: pass it to a mounted <Form form={form}>.');
    return this.host;
  }
}

function createInstance(store: FormStore): FormInstance {
  return {
    getFieldValue: (name: string) => store.get(name),
    getFieldsValue: (names?: true | readonly string[]) => store.fieldsValue(names),
    setFieldValue: (name: string, value: unknown) => store.set(name, value),
    setFieldsValue: (values: FormPartial<object>) => store.merge(values),
    setFields: (fields: readonly Partial<FieldData>[]) => store.setFields(fields),
    resetFields: (names?: readonly string[]) => store.reset(names),
    validateFields: (names?: readonly string[], options?: FormValidateOptions) => store.validate(names, options),
    submit: () => queueMicrotask(() => store.connected()?.element()?.requestSubmit()),
    isFieldTouched: (name: string) => store.touched(name),
    isFieldsTouched: (names?: readonly string[], all = false) => {
      const list = names ?? store.names();
      return all ? list.every((name) => store.touched(name)) : list.some((name) => store.touched(name));
    },
    isFieldValidating: (name: string) => store.field(name).validating,
    getFieldError: (name: string) => store.field(name).errors,
    getFieldWarning: (name: string) => store.field(name).warnings,
    getFieldsError: (names?: readonly string[]) => (names ?? store.names()).map((name) => ({ name, errors: store.field(name).errors, warnings: store.field(name).warnings })),
    getFieldElement: (name: string) => store.entry(name)?.element() ?? null,
    scrollToField: (name: string, options?: FormScrollOptions) => revealElement(store.entry(name)?.element() ?? null, options, false),
  } as unknown as FormInstance;
}

/** The store behind an instance of `useForm`. */
export const storeOf = (form: object): FormStore => (form as { readonly [STORE]: FormStore })[STORE];
