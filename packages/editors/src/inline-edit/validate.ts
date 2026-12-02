// InlineEdit validation: the rules compile with the Data
// Grid evaluator (`@salmonui/core/validation`); built-in rules run synchronously, the `schema` and
// custom `validate` functions may be async. Pure: Node-testable.

import { compileValidationRules, DEFAULT_VALIDATION_MESSAGES, firstMessage, NO_ERRORS, type ColumnValidation, type ValidationMessageText, type ValidatorContext } from '@salmonui/core/validation';
import type { InlineEditValidation } from './types.js';

export interface InlineEditValidator {
  /** Built-in rules: the first message, or an empty list. */
  readonly sync: (value: unknown) => readonly string[];
  /** The `schema`, then the custom rules; null when there are none. */
  readonly custom: ((value: unknown) => string | null | PromiseLike<string | null>) | null;
}

// Custom validators of InlineEdit take only the value; the grid context is a frozen stub.
const CONTEXT = Object.freeze({ rowId: '', columnId: '', column: undefined, isNew: false }) as unknown as ValidatorContext<unknown>;

/** The shared `validation` family of a `LocaleProvider` (`validationRequired`, `validationMin`, ...). */
export type ValidationFamilyText = { readonly [K in keyof ValidationMessageText as `validation${Capitalize<K>}`]?: ValidationMessageText[K] };

/** Compiles `rules` with the messages of `text` over English; `locale` chooses their plural forms. `rules.messages` wins. */
export function compileInlineValidation(rules: InlineEditValidation<never> | undefined, text?: ValidationFamilyText, locale?: string): InlineEditValidator | null {
  if (!rules) return null;
  const messages: Record<string, unknown> = { ...DEFAULT_VALIDATION_MESSAGES };
  for (const key in messages) messages[key] = (text as Record<string, unknown> | undefined)?.[`validation${key[0]!.toUpperCase()}${key.slice(1)}`] ?? messages[key];
  const compiled = compileValidationRules(rules as unknown as ColumnValidation, messages as unknown as ValidationMessageText, undefined, locale);
  const { schema, custom } = compiled;
  return {
    sync: (value) => compiled.validate(value, undefined),
    custom: schema || custom ? (value) => firstMessage([schema && (() => schema(value)), custom && (() => custom(value, undefined, CONTEXT) as string | null | PromiseLike<string | null>)]) : null,
  };
}

/** Runs every rule; returns the errors synchronously when no custom rule is async. */
export function runValidation(validator: InlineEditValidator | null, value: unknown): readonly string[] | Promise<readonly string[]> {
  if (!validator) return NO_ERRORS;
  const errors = validator.sync(value);
  if (errors.length || !validator.custom) return errors;
  const out = validator.custom(value);
  if (out && typeof (out as PromiseLike<string | null>).then === 'function') {
    return Promise.resolve(out).then((message) => (message ? Object.freeze([message]) : NO_ERRORS));
  }
  return out ? Object.freeze([out as string]) : NO_ERRORS;
}
