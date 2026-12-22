// Types of the form instance. A field name is a path into the values
// (`address.city`, `lines.0.qty`), the Data Grid's `field: 'a.b'`.

type Leaf = string | number | bigint | boolean | symbol | null | undefined | Date | Blob | ((...args: never[]) => unknown);
type Less = [never, 0, 1, 2, 3, 4];

/** Every name path of `T`, five levels deep; any string when its keys are not known. */
export type FieldPath<T, Depth extends number = 5> = [Depth] extends [never]
  ? never
  : T extends Leaf
    ? never
    : T extends readonly (infer Item)[]
      ? `${number}` | `${number}.${FieldPath<Item, Less[Depth]>}`
      : string extends keyof T
        ? string
        : { [K in keyof T & string]-?: K | `${K}.${FieldPath<T[K], Less[Depth]>}` }[keyof T & string];

/** The value at the path `P` of `T`. */
export type FieldPathValue<T, P extends string> = P extends keyof T
  ? T[P]
  : P extends `${infer Head}.${infer Rest}`
    ? Head extends keyof T
      ? FieldPathValue<NonNullable<T[Head]>, Rest>
      : T extends readonly (infer Item)[]
        ? FieldPathValue<NonNullable<Item>, Rest>
        : unknown
    : T extends readonly (infer Item)[]
      ? Item | undefined
      : unknown;

/** `T` with every key of its plain objects optional; arrays are whole. */
export type FormPartial<T> = T extends Leaf | readonly unknown[] ? T : { readonly [K in keyof T]?: FormPartial<T[K]> | undefined };

/** State of one field. */
export interface FieldData {
  readonly name: string;
  readonly value: unknown;
  /** The user changed the field. */
  readonly touched: boolean;
  readonly validating: boolean;
  readonly errors: readonly string[];
  readonly warnings: readonly string[];
}

/** Errors of one field, in form order. */
export interface FieldErrors {
  readonly name: string;
  readonly errors: readonly string[];
}

/** `ScrollIntoViewOptions` (default `block: 'nearest'`), and whether the control takes the focus. */
export interface FormScrollOptions extends ScrollIntoViewOptions {
  readonly focus?: boolean | undefined;
}

export interface FormValidateOptions {
  /** Reports without showing messages. */
  readonly validateOnly?: boolean | undefined;
  /** `names` also match the fields below them (`address` checks `address.city`). */
  readonly recursive?: boolean | undefined;
}

/** What `useForm()` returns: reads and writes the fields of the `Form` it is given to. */
export interface FormInstance<Values extends object = Record<string, unknown>> {
  getFieldValue<P extends FieldPath<Values>>(name: P): FieldPathValue<Values, P>;
  /** Values of the mounted fields; `true` adds the stored values without a field; `names` picks. */
  getFieldsValue(names?: true | readonly FieldPath<Values>[]): Values;
  /** Not a user change: `onValuesChange` does not fire, and the field drops its errors. */
  setFieldValue<P extends FieldPath<Values>>(name: P, value: FieldPathValue<Values, P>): void;
  /** Merges plain objects key by key; arrays are replaced. */
  setFieldsValue(values: FormPartial<Values>): void;
  /** Sets values, `touched` and messages; `errors` stay until the value changes or a submit validates. */
  setFields(fields: readonly (Partial<Omit<FieldData, 'name' | 'validating'>> & { readonly name: FieldPath<Values> })[]): void;
  /** Back to the initial values, without errors: the named fields, or the whole form (its native `reset`). */
  resetFields(names?: readonly FieldPath<Values>[]): void;
  /** Runs the rules and shows their messages: the values, or a rejection with `FormValidationError`. */
  validateFields(names?: readonly FieldPath<Values>[], options?: FormValidateOptions): Promise<Values>;
  /** Submits as a press on the submit button does. */
  submit(): void;
  /** The user changed the field or one below it. */
  isFieldTouched(name: FieldPath<Values>): boolean;
  /** Any of the fields (default every field); with `all`, each of them. */
  isFieldsTouched(names?: readonly FieldPath<Values>[], all?: boolean): boolean;
  isFieldValidating(name: FieldPath<Values>): boolean;
  /** The errors the field shows. */
  getFieldError(name: FieldPath<Values>): readonly string[];
  getFieldWarning(name: FieldPath<Values>): readonly string[];
  getFieldsError(names?: readonly FieldPath<Values>[]): readonly (FieldErrors & { readonly warnings: readonly string[] })[];
  getFieldElement(name: FieldPath<Values>): HTMLElement | null;
  scrollToField(name: FieldPath<Values>, options?: FormScrollOptions): void;
}
