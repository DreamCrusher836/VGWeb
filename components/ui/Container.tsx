import type { ReactNode } from "react";
import { cn } from "./cn";

/**
 * Container — centers content at the token max-width with the token gutters
 * (px-6 mobile / px-10 at the lg desktop switch). Mirrors the `.site-container`
 * utility from globals.css, exposed as a typed component for page assembly.
 */
export interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export function Container({ children, className }: ContainerProps) {
  return (
    <div className={cn("mx-auto w-full max-w-container px-6 lg:px-10", className)}>
      {children}
    </div>
  );
}
