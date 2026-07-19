import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "./cn";

/**
 * Button — brand action control. Renders <Link> when `href` is passed, else a
 * native <button>. Server component (hover/focus are pure CSS).
 *
 * Variants:
 *   - primary: pine-700 bg, white text (hover → pine-500)
 *   - accent:  oak-500 bg, ink-900 text (hover → oak-300)
 *   - outline: 2px current-color border, transparent bg; works on any surface.
 *              Set the text color via className so border + hover fill inherit it.
 *              Hover fills with the current color at 10% (.bg-current-10 utility).
 *
 * Squared edges (radius 0) are a brand rule. Motion uses duration-base + ease-craft:
 * background shift plus a 2px translate-y lift. Min touch target 44px (min-h-11).
 * Focus-visible shows a 2px offset oak-500 outline.
 */
export type ButtonVariant = "primary" | "outline" | "accent";
export type ButtonSize = "md" | "lg";

const BASE =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-none font-body text-sm font-semibold uppercase tracking-wide " +
  "transition duration-base ease-craft hover:-translate-y-0.5 " +
  "outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oak-500";

const VARIANT: Record<ButtonVariant, string> = {
  primary: "bg-pine-700 text-white hover:bg-pine-500",
  accent: "bg-oak-500 text-ink-900 hover:bg-oak-300",
  outline: "border-2 border-current bg-transparent hover:bg-current-10",
};

const SIZE: Record<ButtonSize, string> = {
  md: "px-6 py-3",
  lg: "px-8 py-4",
};

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = BaseProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof BaseProps> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, keyof BaseProps | "href"> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: ButtonProps) {
  const classes = cn(BASE, VARIANT[variant], SIZE[size], className);

  if (typeof rest.href === "string") {
    const linkProps = rest as ComponentPropsWithoutRef<typeof Link>;
    return (
      <Link className={classes} {...linkProps}>
        {children}
      </Link>
    );
  }

  // In the button branch `href` is undefined; spreading it onto <button> is a
  // no-op, so no need to strip it out.
  const buttonProps = rest as ComponentPropsWithoutRef<"button">;
  return (
    <button type="button" className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
