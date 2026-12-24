import Link from "next/link";
import { ReactNode } from "react";
import { ArrowRight, Phone } from "lucide-react";

export type ButtonVariant = "light" | "dark";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  light: "bg-white text-ink focus-visible:outline-white",
  dark: "bg-ink text-white focus-visible:outline-ink",
};

const SHELL =
  "group inline-flex items-center justify-between gap-7 rounded-full py-1.5 pr-1.5 pl-7 text-[15px] font-medium whitespace-nowrap transition-transform duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 disabled:opacity-60";

function Disc({ phone = false }: { phone?: boolean }) {
  const Icon = phone ? Phone : ArrowRight;
  return (
    <span
      aria-hidden
      className="flex size-12 shrink-0 items-center justify-center rounded-full bg-mint text-ink"
    >
      <Icon
        size={phone ? 18 : 20}
        strokeWidth={1.5}
        className={`transition-transform duration-300 ${phone ? "" : "group-hover:translate-x-1"}`}
      />
    </span>
  );
}

/** Pill with the arrow disc on its right edge. The one button style on the site. */
export function Button({
  href,
  variant = "light",
  children,
  className = "",
}: {
  href: string;
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={`${SHELL} ${VARIANT_CLASSES[variant]} ${className}`}>
      {children}
      <Disc phone={href.startsWith("tel:")} />
    </Link>
  );
}

export function SubmitButton({
  disabled,
  children,
}: {
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button type="submit" disabled={disabled} className={`${SHELL} ${VARIANT_CLASSES.light}`}>
      {children}
      <Disc />
    </button>
  );
}
