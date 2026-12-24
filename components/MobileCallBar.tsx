import { Phone } from "lucide-react";
import Link from "next/link";
import { BUSINESS } from "@/lib/site-data";

export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 px-4 pb-4 lg:hidden">
      <div className="flex gap-2 rounded-full bg-white p-1.5 shadow-[0_12px_40px_-8px_rgb(2_14_18/0.45)] ring-1 ring-ink/10">
        <a
          href={`tel:${BUSINESS.phoneTel}`}
          aria-label={`Call ${BUSINESS.phoneDisplay}`}
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-mint text-ink active:scale-[0.98]"
        >
          <Phone size={17} strokeWidth={1.5} />
        </a>
        <Link
          href="/contact"
          className="flex flex-1 items-center justify-center rounded-full bg-ink text-[15px] font-medium text-white active:scale-[0.98]"
        >
          Schedule a Consultation
        </Link>
      </div>
    </div>
  );
}
