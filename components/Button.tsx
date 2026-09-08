import Link from "next/link";
import { ReactNode } from "react";
import { ArrowUpRight, Phone } from "lucide-react";

type Variant = "lime" | "dark" | "outline" | "outline-light";
type Size = "md" | "lg";

const VARIANT_CLASSES: Record<Variant, string> = {
  lime: "bg-lime-400 text-forest-950 hover:bg-lime-500",
  dark: "bg-forest-900 text-cream-50 hover:bg-forest-800",
  outline:
    "bg-transparent text-ink-900 border border-ink-900/15 hover:border-ink-900/40 hover:bg-ink-900/5",
  "outline-light":
    "bg-transparent text-cream-50 border border-cream-50/25 hover:border-cream-50/60 hover:bg-cream-50/10",
};

const SIZE_CLASSES: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-[15px]",
};

export function Button({
  href,
  variant = "lime",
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
      className={`inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-700 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
    >
      {isTel && <Phone size={16} strokeWidth={2.25} />}
      {children}
      {arrow && <ArrowUpRight size={17} strokeWidth={2.25} />}
    </Link>
  );
}
