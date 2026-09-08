import Link from "next/link";
import { ReactNode } from "react";
import { Phone } from "lucide-react";

type Variant = "primary" | "secondary" | "ghost";

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    "bg-gold-500 text-navy-950 hover:bg-gold-400 focus-visible:outline-gold-600",
  secondary:
    "bg-transparent text-ivory-50 border border-ivory-50/40 hover:border-ivory-50 hover:bg-ivory-50/10 focus-visible:outline-ivory-50",
  ghost:
    "bg-transparent text-navy-900 border border-navy-900/20 hover:border-navy-900/40 hover:bg-navy-900/5 focus-visible:outline-navy-900",
};

export function Button({
  href,
  variant = "primary",
  children,
  className = "",
  icon,
}: {
  href: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
}) {
  const isTel = href.startsWith("tel:");
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3.5 text-sm font-medium tracking-wide uppercase transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {icon ?? (isTel && <Phone size={16} strokeWidth={2} />)}
      {children}
    </Link>
  );
}
