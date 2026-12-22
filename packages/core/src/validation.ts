// `@salmonui/core/validation`: validation rules shared by the Data Grid
// columns, form fields, InlineEdit and QueryBuilder. Rules use the
// HTML constraint-validation names (`pattern`) and `validate(value, row)` for
// custom rules (column `validation`); each rule value is either the rule
// argument or `[argument, message]`. Rules compile once per compiled column
// into one closure; a keystroke runs only the closures of that column, and
// built-in rules allocate nothing on success (they return a shared empty
// array). `schema` takes any Standard Schema (Zod, Valibot, ArkType, ...).

import type { RowId } from './data.js';
import type { LocaleMessage } from './format.js';
import { formatMessage } from './internal/dates/text.js';

/**
 * The Standard Schema v1 interface (https://standardschema.dev), copied as
 * the specification asks so Salmon UI depends on no package for it. Zod,
 * Valibot, ArkType and other libraries implement it.
 */
export interface StandardSchemaV1<Input = unknown, Output = Input> {
  /** The Standard Schema properties. */
  readonly '~standard': StandardSchemaV1.Props<Input, Output>;
}

// eslint-disable-next-line @typescript-eslint/no-namespace
export declare namespace StandardSchemaV1 {
  /** The Standard Schema properties interface. */
  export interface Props<Input = unknown, Output = Input> {
    /** The version number of the standard. */
    readonly version: 1;
    /** The vendor name of the schema library. */
    readonly vendor: string;
    /** Validates unknown input values. */
    readonly validate: (value: unknown) => Result<Output> | Promise<Result<Output>>;
    /** Inferred types associated with the schema. */
    readonly types?: Types<Input, Output> | undefined;
  }

  /** The result interface of the validate function. */
  export type Result<Output> = SuccessResult<Output> | FailureResult;

  /** The result interface if validation succeeds. */
  export interface SuccessResult<Output> {
    /** The typed output value. */
    readonly value: Output;
    /** The non-existent issues. */
    readonly issues?: undefined;
  }

  /** The result interface if validation fails. */
  export interface FailureResult {
    /** The issues of failed validation. */
    readonly issues: ReadonlyArray<Issue>;
  }

  /** The issue interface of the failure output. */
  export interface Issue {
    /** The error message of the issue. */
    readonly message: string;
    /** The path of the issue, if any. */
    readonly path?: ReadonlyArray<PropertyKey | PathSegment> | undefined;
  }

  /** The path segment interface of the issue. */
  export interface PathSegment {
    /** The key representing a path segment. */
    readonly key: PropertyKey;
  }

  /** The Standard Schema types interface. */
  export interface Types<Input = unknown, Output = Input> {
    /** The input type of the schema. */
    readonly input: Input;
    /** The output type of the schema. */
    readonly output: Output;
  }

  /** Infers the input type of a Standard Schema. */
  export type InferInput<Schema extends StandardSchemaV1> = NonNullable<Schema['~standard']['types']>['input'];

  /** Infers the output type of a Standard Schema. */
  export type InferOutput<Schema extends StandardSchemaV1> = NonNullable<Schema['~standard']['types']>['output'];
}

/** A rule argument, or `[argument, message]` to override the message. */
export type RuleValue<T> = T | readonly [T, string];

/** Context passed to custom validators; `Column` is the host's column (the Data Grid passes its compiled column). */
export interface ValidatorContext<Row, Column = unknown> {
  readonly rowId: RowId;
  readonly columnId: string;
  readonly column: Column;
  /** True for a row added in this edit session (not yet saved). */
  readonly isNew: boolean;
}

/**
 * Context of a form field's custom validators (`@salmonui/inputs/form` `Field`). It is passed as both the `row` and the
 * `ctx` argument, so `validate(value, { formData })` reads other fields.
 */
export interface FieldValidatorContext {
  /** The field's `name` (`''` without one). */
  readonly name: string;
  /** The owning form's data at validation time; `null` outside a form. */
  readonly formData: FormDataLike | null;
  readonly isNew: false;
  /** The value of another field of a `Form` that holds its values (`form`, `initialValues`, `onFinish`); `undefined` elsewhere. */
  readonly getFieldValue: (name: string) => unknown;
}

/** The read side of `FormData` (core has no DOM types). */
export interface FormDataLike {
  get(name: string): unknown;
  getAll(name: string): unknown[];
  has(name: string): boolean;
}

/**
 * Custom validator: returns an error message, or null / undefined / true when
 * the value is valid (false uses the rule message). May return a promise
 * (async validation): commit waits for it.
 */
export type CustomValidator<Row = unknown, Ctx = ValidatorContext<Row>> = (
  value: unknown,
  row: Row,
  ctx: Ctx,
) => string | boolean | null | undefined | PromiseLike<string | boolean | null | undefined>;

export interface ColumnValidation<Row = unknown, Ctx = ValidatorContext<Row>> {
  readonly required?: RuleValue<boolean>;
  readonly min?: RuleValue<number | string>;
  readonly max?: RuleValue<number | string>;
  readonly range?: RuleValue<readonly [number | string, number | string]>;
  readonly minLength?: RuleValue<number>;
  readonly maxLength?: RuleValue<number>;
  readonly rangeLength?: RuleValue<readonly [number, number]>;
  /** The exact length of a text or an array; a shorter value shows the `minLength` message, a longer one the `maxLength` message. */
  readonly length?: RuleValue<number>;
  /** The allowed values; every entry of an array value must be one of them. Shows the `validate` message. */
  readonly enum?: readonly (string | number | boolean | null)[] | readonly [readonly (string | number | boolean | null)[], string];
  /** Refuses a text of only spaces, which otherwise counts as empty, in an optional field too. Shows the `required` message. */
  readonly whitespace?: RuleValue<boolean>;
  readonly number?: RuleValue<boolean>;
  readonly digits?: RuleValue<boolean>;
  readonly email?: RuleValue<boolean>;
  readonly url?: RuleValue<boolean>;
  readonly date?: RuleValue<boolean>;
  readonly dateIso?: RuleValue<boolean>;
  readonly creditcard?: RuleValue<boolean>;
  readonly tel?: RuleValue<boolean>;
  /**
   * A pattern string or a RegExp, tested as a search: a partial match
   * passes, so anchor the pattern (`^[A-Z]{3}$`) to require the whole value.
   */
  readonly pattern?: RuleValue<string | RegExp>;
  /** One custom validator, `[validator, message]`, or several. */
  readonly validate?: CustomValidator<Row, Ctx> | readonly [CustomValidator<Row, Ctx>, string] | readonly CustomValidator<Row, Ctx>[];
  /**
   * A Standard Schema (Zod, Valibot, ArkType, ...) run after the built-in
   * rules pass and before `validate`. It also runs on empty values, so the
   * schema decides whether a value is optional; `required` alone marks the
   * field required (`aria-required`). A failure shows the first issue's
   * message; a thrown error or rejected promise shows the `validate`
   * message. The schema's output value is ignored (rules never transform
   * values). May be async.
   */
  readonly schema?: StandardSchemaV1 | undefined;
  /** Turns the value into the one every rule checks; the stored value stays as it is. */
  readonly transform?: ((value: unknown) => unknown) | undefined;
  /** Message overrides of this column, keyed by rule name; they win over `edit.messages`. */
  readonly messages?: Partial<ValidationMessageText>;
}

/** Rules of a form field: the column vocabulary with the field context. */
export interface FieldValidation extends ColumnValidation<FieldValidatorContext, FieldValidatorContext> {
  /** Rules whose messages show as warnings: they never make the field invalid or block a submit. */
  readonly warn?: ColumnValidation<FieldValidatorContext, FieldValidatorContext> | undefined;
  /** `false` checks every rule and shows all messages; default `true`, the first failing one only. */
  readonly validateFirst?: boolean | undefined;
  /** Waits this many ms after a change before the rules run; blur and submit run them at once. */
  readonly debounce?: number | undefined;
  /** Names of other fields: when one of them changes, a field that was already checked checks its rules again. */
  readonly dependencies?: readonly string[] | undefined;
}

/** Message templates; `{0}` and `{1}` are the rule arguments. */
export interface ValidationMessages {
  readonly required: string;
  readonly min: string;
  readonly max: string;
  readonly range: string;
  readonly minLength: string;
  readonly maxLength: string;
  readonly rangeLength: string;
  readonly number: string;
  readonly digits: string;
  readonly email: string;
  readonly url: string;
  readonly date: string;
  readonly dateIso: string;
  readonly creditcard: string;
  readonly tel: string;
  readonly pattern: string;
  readonly validate: string;
}

/**
 * Message overrides: `ValidationMessages` whose length messages may also be
 * plural forms. The form is chosen for the last rule argument, the number
 * next to the counted noun: `{0}` of `minLength` and `maxLength`, `{1}` (the
 * upper bound) of `rangeLength`.
 */
export type ValidationMessageText = { readonly [K in keyof ValidationMessages]: K extends 'minLength' | 'maxLength' | 'rangeLength' ? LocaleMessage : string };

/** English defaults. Override with `edit.messages` / `editing.messages`. */
export const DEFAULT_VALIDATION_MESSAGES: ValidationMessages = Object.freeze({
  required: 'This field is required.',
  min: 'Please enter a value greater than or equal to {0}.',
  max: 'Please enter a value less than or equal to {0}.',
  range: 'Please enter a value between {0} and {1}.',
  minLength: 'Please enter at least {0} characters.',
  maxLength: 'Please enter no more than {0} characters.',
  rangeLength: 'Please enter a value between {0} and {1} characters long.',
  number: 'Please enter a valid number.',
  digits: 'Please enter only digits.',
  email: 'Please enter a valid email address.',
  url: 'Please enter a valid URL.',
  date: 'Please enter a valid date.',
  dateIso: 'Please enter a valid date (ISO).',
  creditcard: 'Please enter a valid credit card number.',
  tel: 'Please enter a valid phone number.',
  pattern: 'Please enter a correct value.',
  validate: 'Please enter a correct value.',
});

export const NO_ERRORS: readonly string[] = Object.freeze([]);

type Check = (value: unknown, row: unknown) => string | null;
type AsyncCheck = (value: unknown, row: unknown, ctx: unknown) => string | PromiseLike<string | null> | null;

/** One column's compiled rules. */
export interface CompiledValidator {
  /** True when a `required` rule (or an implicit primary-key requirement) applies. */
  readonly required: boolean;
  /** Synchronous built-in rules: the first failing message, as a one-element array, or `NO_ERRORS`. */
  validate(value: unknown, row: unknown): readonly string[];
  /** Custom validators: a message, null, or a promise of either. Null when the column has no custom rule. */
  readonly custom: AsyncCheck | null;
  /**
   * The `schema` rule: a message, null, or a promise of either (it never
   * rejects; a throwing schema gives the `validate` message). Hosts run it
   * after the built-in rules pass, before `custom`, also on empty values.
   * Null when the rules have no schema.
   */
  readonly schema: ((value: unknown) => CheckResult) | null;
  /** With `validateFirst: false`, every custom validator on its own; else null. */
  readonly every: readonly AsyncCheck[] | null;
}

/** A message, null (valid), or a promise of either. */
export type CheckResult = string | null | PromiseLike<string | null>;

const isThenable = (x: unknown): x is PromiseLike<unknown> => x !== null && typeof x === 'object' && typeof (x as PromiseLike<unknown>).then === 'function';

/**
 * @internal Runs `steps` in order until one gives a message; an async step
 * is awaited before the next one runs. Falsy steps are skipped.
 */
export function firstMessage(steps: readonly ((() => CheckResult) | null | undefined | false | '')[]): string | null | Promise<string | null> {
  for (let i = 0; i < steps.length; i++) {
    const step = steps[i];
    if (!step) continue;
    const out = step();
    if (isThenable(out)) return Promise.resolve(out).then((message) => message || firstMessage(steps.slice(i + 1)));
    if (out) return out;
  }
  return null;
}

/** @internal The outcome of `runFieldRules`. */
export interface FieldRulesResult {
  readonly errors: readonly string[];
  /** The field's own rules passed, so an error comes from the form schema. */
  readonly ownPassed: boolean;
}

/**
 * @internal The rules of a form field after the synchronous ones (`sync` are
 * their errors): the schema, the custom validators (skipped for an empty
 * value), then `issue`, the form schema's message for the field. `issue` also
 * runs when an own rule fails, for the other fields it updates.
 */
export function runFieldRules(compiled: CompiledValidator | null, value: unknown, sync: readonly string[], context: () => FieldValidatorContext, issue: (() => CheckResult) | null): FieldRulesResult | Promise<FieldRulesResult> {
  const schema = compiled?.schema;
  const filled = value !== null && value !== undefined && value !== '';
  const call = (check: AsyncCheck) => (): CheckResult => {
    const ctx = context();
    return check(value, ctx, ctx);
  };
  const failed = (errors: readonly string[]): FieldRulesResult => {
    void issue?.();
    return { errors, ownPassed: false };
  };
  const last = (message: string | null): FieldRulesResult => ({ errors: message ? [message] : NO_ERRORS, ownPassed: true });
  const form = (): FieldRulesResult | Promise<FieldRulesResult> => {
    const out = issue?.() ?? null;
    return isThenable(out) ? Promise.resolve(out).then(last) : last(out);
  };
  const every = compiled?.every;
  if (every) {
    const outs = [schema && (() => schema(value)), ...(filled ? every.map(call) : [])].map((step) => (step ? step() : null));
    const all = (messages: readonly (string | null)[]): FieldRulesResult | Promise<FieldRulesResult> => {
      const errors = [...sync, ...messages.filter((m): m is string => Boolean(m))];
      return errors.length ? failed(errors) : form();
    };
    return outs.some(isThenable) ? Promise.all(outs).then(all) : all(outs as (string | null)[]);
  }
  if (sync.length) return failed(sync);
  const custom = compiled?.custom;
  const out = firstMessage([schema && (() => schema(value)), filled && custom && call(custom)]);
  const next = (message: string | null): FieldRulesResult | Promise<FieldRulesResult> => (message ? failed([message]) : form());
  return isThenable(out) ? Promise.resolve(out).then(next) : next(out);
}

/** The first issue's message of a Standard Schema result (`fallback` when it has none), or null on success. */
function issueMessage(result: StandardSchemaV1.Result<unknown>, fallback: string): string | null {
  if (!result.issues) return null;
  return result.issues[0]?.message || fallback;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const URL_PATTERN = /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/i;
const DIGITS = /^\d+$/;
const DATE_ISO = /^\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?)?$/;
const TEL = /^\+?[\d\s().-]{6,20}$/;

/** No value: `null`, `undefined`, `NaN`, or a string of only whitespace (which `required` refuses, as `''`). */
function isEmpty(value: unknown): boolean {
  return value === null || value === undefined || (typeof value === 'string' && value.trim() === '') || (typeof value === 'number' && Number.isNaN(value));
}

function argOf<T>(rule: RuleValue<T>, pair: boolean): { arg: T; message: string | null } {
  if (!Array.isArray(rule)) return { arg: rule as T, message: null };
  // Pair rules (`range`, `rangeLength`): `[lo, hi]` or `[[lo, hi], message]`.
  if (pair && !Array.isArray(rule[0])) return { arg: rule as unknown as T, message: null };
  return { arg: rule[0] as T, message: typeof rule[1] === 'string' ? rule[1] : null };
}

/**
 * @internal Fills `{0}` and `{1}` of a message template (form fields reuse
 * it). Plural forms are chosen for the last argument in `locale` (default `en-US`).
 */
export function formatValidationMessage(message: LocaleMessage, a?: unknown, b?: unknown, locale?: string): string {
  const template = typeof message === 'string' ? message : formatMessage(message, { count: Number(b ?? a) }, locale);
  return template.replace('{0}', String(a)).replace('{1}', String(b));
}

function asNumber(value: unknown): number {
  if (typeof value === 'number') return value;
  if (value instanceof Date) return value.getTime();
  if (typeof value === 'string' && value.trim() !== '') return Number(value);
  return Number.NaN;
}

/** A bound for min/max/range: numbers as is, dates (ISO strings or Date) as epoch ms when the value is a date. */
function boundOf(bound: unknown, value: unknown): number {
  if (value instanceof Date || isDateBound(bound)) {
    if (bound instanceof Date) return bound.getTime();
    if (typeof bound === 'string') return new Date(bound).getTime();
  }
  return asNumber(bound);
}

/** An ISO date bound: the value is a date too, as a Date, an ISO string or a PlainDate (date fields, Query Builder). */
const isDateBound = (bound: unknown): boolean => typeof bound === 'string' && DATE_ISO.test(bound);

/** The value compared with `boundOf(bound, value)`. */
const valueOf = (value: unknown, bound: unknown): number => (isDateBound(bound) && typeof value !== 'number' ? new Date(value instanceof Date ? value : String(value)).getTime() : asNumber(value));

function lengthOf(value: unknown): number {
  return typeof value === 'string' || Array.isArray(value) ? value.length : String(value).length;
}

function luhn(value: string): boolean {
  const digits = value.replace(/[\s-]/g, '');
  if (!/^\d{12,19}$/.test(digits)) return false;
  let sum = 0;
  let double = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let d = digits.charCodeAt(i) - 48;
    if (double) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    double = !double;
  }
  return sum % 10 === 0;
}

function toPattern(pattern: string | RegExp): RegExp {
  if (pattern instanceof RegExp) return new RegExp(pattern.source, pattern.flags.replace('g', '').replace('y', ''));
  return new RegExp(pattern);
}

/**
 * Compiles `rules` into one validator. `implicitRequired` adds a required
 * check without a rule (primary keys of new rows). `locale` (default
 * `en-US`) chooses the plural forms of the length messages.
 */
export function compileValidationRules<Row = unknown, Ctx = ValidatorContext<Row>>(
  rules: ColumnValidation<Row, Ctx> | undefined,
  baseMessages: ValidationMessageText = DEFAULT_VALIDATION_MESSAGES,
  implicitRequired = false,
  locale?: string,
): CompiledValidator {
  const messages: ValidationMessageText = rules?.messages ? { ...baseMessages, ...rules.messages } : baseMessages;
  const checks: Check[] = [];
  let required = implicitRequired;
  let requiredMessage = messages.required;
  if (rules?.required !== undefined) {
    const { arg, message } = argOf(rules.required, false);
    required = arg === true || implicitRequired;
    if (message) requiredMessage = message;
  }
  const add = <T>(rule: RuleValue<T> | undefined, pair: boolean, build: (arg: T, message: string | null) => Check | null): void => {
    if (rule === undefined) return;
    const { arg, message } = argOf(rule, pair);
    const check = build(arg, message);
    if (check) checks.push(check);
  };
  const flag = (rule: RuleValue<boolean> | undefined, test: (value: unknown) => boolean, fallback: string): void =>
    add(rule, false, (on: boolean, message) => (on ? (v) => (test(v) ? null : (message ?? fallback)) : null));

  if (rules) {
    flag(rules.number, (v) => typeof v === 'number' ? Number.isFinite(v) : !Number.isNaN(asNumber(v)), messages.number);
    flag(rules.digits, (v) => DIGITS.test(String(v)), messages.digits);
    flag(rules.email, (v) => EMAIL.test(String(v)), messages.email);
    flag(rules.url, (v) => URL_PATTERN.test(String(v)), messages.url);
    flag(rules.date, (v) => (v instanceof Date ? !Number.isNaN(v.getTime()) : !Number.isNaN(new Date(String(v)).getTime())), messages.date);
    flag(rules.dateIso, (v) => (v instanceof Date ? !Number.isNaN(v.getTime()) : DATE_ISO.test(String(v))), messages.dateIso);
    flag(rules.creditcard, (v) => luhn(String(v)), messages.creditcard);
    flag(rules.tel, (v) => TEL.test(String(v)), messages.tel);
    add(rules.min, false, (min: number | string, message) => (v) => (valueOf(v, min) >= boundOf(min, v) ? null : formatValidationMessage(message ?? messages.min, min)));
    add(rules.max, false, (max: number | string, message) => (v) => (valueOf(v, max) <= boundOf(max, v) ? null : formatValidationMessage(message ?? messages.max, max)));
    add<readonly [number | string, number | string]>(rules.range, true, ([lo, hi], message) => (v) =>
      valueOf(v, lo) >= boundOf(lo, v) && valueOf(v, hi) <= boundOf(hi, v) ? null : formatValidationMessage(message ?? messages.range, lo, hi),
    );
    add(rules.minLength, false, (min: number, message) => (v) => (lengthOf(v) >= min ? null : formatValidationMessage(message ?? messages.minLength, min, undefined, locale)));
    add(rules.maxLength, false, (max: number, message) => (v) => (lengthOf(v) <= max ? null : formatValidationMessage(message ?? messages.maxLength, max, undefined, locale)));
    add<readonly [number, number]>(rules.rangeLength, true, ([lo, hi], message) => (v) => {
      const n = lengthOf(v);
      return n >= lo && n <= hi ? null : formatValidationMessage(message ?? messages.rangeLength, lo, hi, locale);
    });
    add(rules.length, false, (n: number, message) => (v) => {
      const own = lengthOf(v);
      return own === n ? null : formatValidationMessage(message ?? (own < n ? messages.minLength : messages.maxLength), n, undefined, locale);
    });
    add<readonly unknown[]>(rules.enum as RuleValue<readonly unknown[]> | undefined, true, (allowed, message) => (v) =>
      (Array.isArray(v) ? v.every((item) => allowed.includes(item)) : allowed.includes(v)) ? null : (message ?? messages.validate),
    );
    add(rules.pattern, false, (pattern: string | RegExp, message) => {
      const re = toPattern(pattern);
      return (v) => (re.test(v instanceof Date ? v.toISOString() : String(v)) ? null : (message ?? messages.pattern));
    });
  }

  const customs: { fn: CustomValidator<Row, Ctx>; message: string }[] = [];
  const custom = rules?.validate;
  if (typeof custom === 'function') customs.push({ fn: custom, message: messages.validate });
  else if (Array.isArray(custom)) {
    if (custom.length === 2 && typeof custom[0] === 'function' && typeof custom[1] === 'string') customs.push({ fn: custom[0] as CustomValidator<Row, Ctx>, message: custom[1] as string });
    else for (const fn of custom as readonly CustomValidator<Row, Ctx>[]) if (typeof fn === 'function') customs.push({ fn, message: messages.validate });
  }

  const sync = checks;
  const needed = required;
  const reqMessage = requiredMessage;
  const required1: readonly string[] = Object.freeze([reqMessage]);
  const transform = rules?.transform;
  const every = (rules as { readonly validateFirst?: boolean | undefined } | undefined)?.validateFirst === false;
  const spaces = rules?.whitespace === undefined ? null : argOf(rules.whitespace, false);
  const spacesError = spaces?.arg ? Object.freeze([spaces.message ?? messages.required]) : null;
  const validate = (input: unknown, row: unknown): readonly string[] => {
    const value = transform ? transform(input) : input;
    if (isEmpty(value)) return needed ? required1 : spacesError && typeof value === 'string' && value !== '' ? spacesError : NO_ERRORS;
    let found: string[] | null = null;
    for (let i = 0; i < sync.length; i++) {
      const message = (sync[i] as Check)(value, row);
      if (message === null) continue;
      if (!every) return Object.freeze([message]);
      (found ??= []).push(message);
    }
    return found ? Object.freeze(found) : NO_ERRORS;
  };

  const resolveCustom = (out: string | boolean | null | undefined, message: string): string | null =>
    out === null || out === undefined || out === true || out === '' ? null : out === false ? message : out;

  const customCheck: AsyncCheck | null = customs.length
    ? (input, row, ctx) => {
        const value = transform ? transform(input) : input;
        for (let i = 0; i < customs.length; i++) {
          const { fn, message } = customs[i] as { fn: CustomValidator<Row, Ctx>; message: string };
          const out = fn(value, row as Row, ctx as Ctx);
          if (out !== null && typeof out === 'object' && typeof (out as PromiseLike<unknown>).then === 'function') {
            // Async: the remaining validators run after this one resolves.
            const rest = customs.slice(i + 1);
            return Promise.resolve(out as PromiseLike<string | boolean | null | undefined>).then(async (first) => {
              const r = resolveCustom(first, message);
              if (r !== null) return r;
              for (const next of rest) {
                const v = resolveCustom(await next.fn(value, row as Row, ctx as Ctx), next.message);
                if (v !== null) return v;
              }
              return null;
            });
          }
          const r = resolveCustom(out as string | boolean | null | undefined, message);
          if (r !== null) return r;
        }
        return null;
      }
    : null;

  const schema = rules?.schema;
  const fallback = messages.validate;
  const schemaCheck = schema
    ? (input: unknown): CheckResult => {
        const value = transform ? transform(input) : input;
        let out: StandardSchemaV1.Result<unknown> | Promise<StandardSchemaV1.Result<unknown>>;
        try {
          out = schema['~standard'].validate(value);
        } catch {
          return fallback;
        }
        return isThenable(out) ? Promise.resolve(out).then((r) => issueMessage(r, fallback), () => fallback) : issueMessage(out, fallback);
      }
    : null;

  const everyCheck = every
    ? customs.map(({ fn, message }): AsyncCheck => (input, row, ctx) => {
        const out = fn(transform ? transform(input) : input, row as Row, ctx as Ctx);
        return isThenable(out) ? Promise.resolve(out as PromiseLike<string | boolean | null | undefined>).then((r) => resolveCustom(r, message)) : resolveCustom(out as string | boolean | null | undefined, message);
      })
    : null;

  return Object.freeze({ required: needed, validate, custom: customCheck, schema: schemaCheck, every: everyCheck });
}
