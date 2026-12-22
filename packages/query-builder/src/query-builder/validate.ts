// Rule validation: completeness of every rule, then
// the field's rules in the Form vocabulary (`compileValidationRules` from
// `@salmonui/core/validation`) on each value: the built-in rules, the
// `schema`, then the custom `validate` functions. A schema or validator that
// answers with a promise leaves the rule pending (`checkQuery`); the
// component awaits it. No React.

import { compileValidationRules, DEFAULT_VALIDATION_MESSAGES, firstMessage, NO_ERRORS, type CompiledValidator, type FieldValidatorContext, type FormDataLike, type ValidationMessages, type ValidationMessageText } from '@salmonui/core/validation';
import { LIST_OPERATORS, NO_VALUE_OPERATORS } from '@salmonui/core/internal/query/operators';
import { isQueryGroup, type QueryGroup, type QueryNode, type QueryRule } from '@salmonui/core/internal/query/types';
import type { FlatField } from './fields.js';
import type { QueryText } from './locale.js';


/** The values a rule carries (both ends of `between`, every list item). */
const valuesOf = (rule: QueryRule): readonly unknown[] => (Array.isArray(rule.value) ? rule.value : [rule.value]);

const blank = (v: unknown): boolean => v === undefined || v === null || v === '' || (typeof v === 'number' && Number.isNaN(v));

/** True when the rule names a field and an operator and has every value it needs. */
export function ruleComplete(rule: QueryRule, field: FlatField | undefined, valueless: (op: string) => boolean): boolean {
  if (!field || !rule.operator) return false;
  if (NO_VALUE_OPERATORS.has(rule.operator) || valueless(rule.operator)) return true;
  const v = rule.value;
  if (rule.operator === 'between') return Array.isArray(v) && v.length === 2 && !blank(v[0]) && !blank(v[1]);
  if (LIST_OPERATORS.has(rule.operator)) return Array.isArray(v) && v.length > 0;
  return field.type === 'boolean' ? typeof v === 'boolean' : !blank(v);
}

/** A rule whose async schema or custom validator has not answered yet. */
export interface PendingRule {
  /** The rule as validated: a later edit replaces the node, so a result for an older one is stale. */
  readonly node: QueryRule;
  readonly errors: Promise<readonly string[]>;
}

/** Errors per rule id (an empty map when valid) and the rules still waiting for an async check. */
export function checkQuery(
  value: QueryGroup,
  fieldOf: (path: string) => FlatField | undefined,
  text: QueryText,
  valueless: (op: string) => boolean,
  locale?: string,
  formData: FormDataLike | null = null,
): { errors: Map<string, readonly string[]>; pending: Map<string, PendingRule> } {
  const errors = new Map<string, readonly string[]>();
  const pending = new Map<string, PendingRule>();
  const compiled = new Map<object, CompiledValidator>();
  const messages = Object.fromEntries(Object.keys(DEFAULT_VALIDATION_MESSAGES).map((k) =>
    [k, text.table[`validation${k.charAt(0).toUpperCase()}${k.slice(1)}`] ?? DEFAULT_VALIDATION_MESSAGES[k as keyof ValidationMessages]],
  )) as unknown as ValidationMessageText;
  /** Built-in rules, the schema, then custom rules, value by value; async steps are awaited in order. */
  const check = (v: CompiledValidator, values: readonly unknown[], ctx: FieldValidatorContext): readonly string[] | Promise<readonly string[]> => {
    for (let i = 0; i < values.length; i++) {
      const x = values[i];
      const e = v.validate(x, null);
      if (e.length) return e;
      const { schema, custom } = v;
      const out = firstMessage([schema && (() => schema(x)), custom && !blank(x) && (() => custom(x, ctx, ctx) as string | null | PromiseLike<string | null>)]);
      if (typeof out === 'string') return [out];
      if (out) return out.then((message) => (message ? [message] : check(v, values.slice(i + 1), ctx)), () => [messages.validate]);
    }
    return NO_ERRORS;
  };
  const walk = (node: QueryNode): void => {
    if (isQueryGroup(node)) {
      node.filters.forEach(walk);
      return;
    }
    const id = node.id as string;
    const field = fieldOf(node.field);
    if (!ruleComplete(node, field, valueless)) {
      errors.set(id, [text('incomplete')]);
      return;
    }
    const rules = field?.def.validation;
    if (!rules || NO_VALUE_OPERATORS.has(node.operator)) return;
    let v = compiled.get(rules);
    if (!v) compiled.set(rules, (v = compileValidationRules(rules, messages, false, locale)));
    const out = check(v, valuesOf(node), { name: node.field, formData, isNew: false, getFieldValue: () => undefined });
    if (out instanceof Promise) pending.set(id, { node, errors: out });
    else if (out.length) errors.set(id, out);
  };
  walk(value);
  return { errors, pending };
}

/** Errors per rule id; an empty map when valid. Synchronous: a rule whose schema or custom validator is async is left out. */
export function validateQuery(value: QueryGroup, fieldOf: (path: string) => FlatField | undefined, text: QueryText, valueless: (op: string) => boolean, locale?: string): Map<string, readonly string[]> {
  return checkQuery(value, fieldOf, text, valueless, locale).errors;
}

/** The value without incomplete rules and empty groups. */
export function validValue(value: QueryGroup, fieldOf: (path: string) => FlatField | undefined, valueless: (op: string) => boolean): QueryGroup {
  const walk = (group: QueryGroup): QueryGroup | null => {
    const filters: QueryNode[] = [];
    for (const n of group.filters) {
      if (isQueryGroup(n)) {
        const g = walk(n);
        if (g) filters.push(g);
      } else if (ruleComplete(n, fieldOf(n.field), valueless)) filters.push(n);
    }
    return filters.length ? { ...group, filters } : null;
  };
  return walk(value) ?? { ...value, filters: [] };
}
