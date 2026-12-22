'use client';
import { expectStylesheet } from '@salmonui/core/internal/dev';

// `@salmonui/inputs/form`: Form, Field and the
// error / description parts. CSS: `@salmonui/inputs/form/styles.css`.
export { Form } from './form/Form.js';
export type { FormFailure, FormProps, FormValidateEvent, FormValidationResult } from './form/Form.js';
export { useForm, useFormInstance, useWatch } from './form/useForm.js';
export { FormValidationError } from './form/store.js';
export type { FieldData, FieldErrors, FieldPath, FieldPathValue, FormInstance, FormPartial, FormScrollOptions, FormValidateOptions } from './form/types.js';
export { FormWatch } from './form/FormWatch.js';
export type { FormWatchProps } from './form/FormWatch.js';
export { FormList } from './form/FormList.js';
export type { FormListActions, FormListProps, FormListRow } from './form/FormList.js';
export { FormProvider } from './form/FormProvider.js';
export type { FormProviderProps } from './form/FormProvider.js';
export { ErrorList } from './form/ErrorList.js';
export type { ErrorListProps } from './form/ErrorList.js';
export { FormSection } from './form/FormSection.js';
export type { FormSectionProps } from './form/FormSection.js';
export { Field, FieldDescription, FieldError, useFieldContext } from './form/Field.js';
export type { FieldProps, FieldRenderProps } from './form/Field.js';
export type { FieldCommonProps, FieldSize, FieldState, FieldValidationText } from './internal/field/field.js';
export type { ValidateOn, ValidationBehavior, ValidationErrors } from '@salmonui/core/internal/field/context';
export type { FieldValidation, FieldValidatorContext } from '@salmonui/core/validation';

// Development: warns once when this family renders without its stylesheet. A textual
// NODE_ENV test, so production bundles drop the call even across chunks.
declare const process: { readonly env: { readonly NODE_ENV?: string } };
if (process.env.NODE_ENV !== 'production') expectStylesheet('@salmonui/inputs/form', 'salmon-field');
