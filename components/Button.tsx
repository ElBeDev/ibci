import Link from "next/link";
import { ReactNode } from "react";
import { ArrowUpRight, Phone } from "lucide-react";

type Variant = "primary" | "secondary" | "forest" | "outline" | "outline-light";
type Size = "md" | "lg";

const VARIANT_CLASSES: Record<Variant, string> = {
  primary: "bg-lime-400 text-forest-950 hover:bg-lime-500",
  secondary: "bg-cta text-cta-text hover:bg-cta-hover",
  // Fixed colors for buttons that sit on lime surfaces in both color schemes.
  forest: "bg-forest-900 text-paper hover:bg-forest-800",
  outline:
    "bg-transparent text-heading border border-ink-900/15 hover:border-ink-900/40 hover:bg-ink-900/5",
  "outline-light":
    "bg-transparent text-paper border border-paper/25 hover:border-paper/60 hover:bg-paper/10",
};

const SIZE_CLASSES: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-[15px]",
};

export function Button({
  href,
  variant = "primary",
  size = "md",
  children,
  className = "",
  arrow = false,
}: {
  href: string;
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
  arrow?: boolean;
}) {
  const isTel = href.startsWith("tel:");
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-[background-color,border-color,transform] duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mark ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
    >
      {isTel && <Phone size={16} strokeWidth={2.25} />}
      {children}
      {arrow && <ArrowUpRight size={17} strokeWidth={2.25} />}
    </Link>
  );
}
