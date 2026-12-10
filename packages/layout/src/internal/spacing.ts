// Gap values of Stack and Grid: a number counts spacing steps of 0.25rem
// (`4` is 1rem, 16px at the default font size); a string is a CSS length,
// used as is.

/** A gap: spacing steps of 0.25rem, or a CSS length. */
export type SpacingValue = number | string;

export const spacing = (value: SpacingValue): string => (typeof value === 'number' ? `${value * 0.25}rem` : value);
