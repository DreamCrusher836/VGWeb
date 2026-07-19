/** Tiny className joiner — filters falsy values. No dependency needed. */
export type ClassValue = string | false | null | undefined;

export const cn = (...classes: ClassValue[]): string =>
  classes.filter(Boolean).join(" ");
