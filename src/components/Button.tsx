import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-accent text-on-accent border-transparent hover:brightness-105 shadow-[0_8px_20px_-6px_color-mix(in_srgb,var(--accent)_80%,transparent)]",
  secondary:
    "bg-surface text-foreground border-border hover:border-accent hover:bg-surface-muted",
  ghost:
    "bg-transparent text-foreground-muted border-transparent hover:text-foreground hover:bg-surface-muted",
};

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  /** Key hint rendered after the label, e.g. "Space". */
  hint?: ReactNode;
};

export function Button({
  variant = "secondary",
  hint,
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-150 active:scale-95 disabled:pointer-events-none disabled:opacity-40 ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {children}
      {hint ? (
        <kbd className="rounded border border-current/30 px-1.5 py-0.5 font-mono text-[10px] opacity-70">
          {hint}
        </kbd>
      ) : null}
    </button>
  );
}
