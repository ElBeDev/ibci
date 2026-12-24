import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** Full-width ruled row with a trailing arrow, used for lists of destinations. */
export function ArrowLink({
  href,
  children,
  onClick,
}: {
  href: string;
  children: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="group flex items-center justify-between gap-4 border-b border-line py-4 text-[17px] font-normal transition-colors hover:border-ink"
    >
      {children}
      <ArrowRight
        aria-hidden
        size={20}
        strokeWidth={1.5}
        className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
      />
    </Link>
  );
}
