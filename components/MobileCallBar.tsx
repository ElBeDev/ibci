import { Phone } from "lucide-react";
import Link from "next/link";
import { BUSINESS } from "@/lib/site-data";

export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 px-4 pb-4 xl:hidden">
      <div className="flex gap-2 rounded-full bg-forest-950 p-1.5 shadow-float">
        <a
          href={`tel:${BUSINESS.phoneTel}`}
          className="flex flex-1 items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold text-cream-50"
        >
          <Phone size={15} strokeWidth={2.25} />
          Call Now
        </a>
        <Link
          href="/contact"
          className="flex flex-1 items-center justify-center rounded-full bg-lime-400 py-3 text-sm font-semibold text-forest-950"
        >
          Schedule
        </Link>
      </div>
    </div>
  );
}
