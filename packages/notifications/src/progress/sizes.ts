/** Diameters of the round shapes. Outside the client module: a server component cannot read its constants. */
export const SIZES = { sm: 32, md: 48, lg: 64 } as const;
/** Round shapes up to this diameter have no room for text: the label is a tooltip. */
export const COMPACT = 32;

/** The radius and stroke width of a ring in SVG user units: the viewBox is 100 wide, so the stroke scales with the diameter. */
export function ringOf(diameter: number, thickness: number | undefined): { readonly r: number; readonly strokeWidth: number } {
  const strokeWidth = ((thickness ?? diameter / 8) / diameter) * 100;
  return { r: 50 - strokeWidth / 2, strokeWidth };
}
