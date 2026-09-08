import { Phone } from "lucide-react";
import Link from "next/link";
import { BUSINESS } from "@/lib/site-data";

export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 px-4 pb-4 xl:hidden">
      <div className="flex gap-2 rounded-full bg-cream-50 p-1.5 shadow-float ring-1 ring-ink-900/10">
        <a
          href={`tel:${BUSINESS.phoneTel}`}
          aria-label={`Call ${BUSINESS.phoneDisplay}`}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cta text-cta-text active:scale-[0.98]"
        >
          <Phone size={16} strokeWidth={2.25} />
        </a>
        <Link
          href="/contact"
          className="flex flex-1 items-center justify-center rounded-full bg-lime-400 text-sm font-semibold text-forest-950 active:scale-[0.98]"
        >
          Schedule a Consultation
        </Link>
      </div>
    </div>
  );
}
