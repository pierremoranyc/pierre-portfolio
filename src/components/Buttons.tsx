import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
};

const variants = {
  primary:
    "border-electric-400 bg-electric-500/95 text-ink-950 shadow-blue-soft hover:bg-electric-300 hover:border-electric-300",
  secondary:
    "border-white/10 bg-white/[0.06] text-white hover:border-electric-300/60 hover:bg-electric-500/10",
  ghost:
    "border-transparent bg-transparent text-slate-300 hover:text-white hover:bg-white/[0.05]",
};

export function ButtonLink({
  children,
  className = "",
  variant = "secondary",
  ...props
}: ButtonLinkProps) {
  return (
    <a
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md border px-5 py-2.5 text-sm font-semibold transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-300 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
