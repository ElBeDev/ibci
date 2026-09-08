import { CalendarCheck, Phone } from "lucide-react";
import Link from "next/link";
import { BUSINESS } from "@/lib/site-data";

export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex border-t border-navy-900/10 bg-ivory-50 lg:hidden">
      <a
        href={`tel:${BUSINESS.phoneTel}`}
        className="flex flex-1 items-center justify-center gap-2 bg-navy-950 py-4 text-sm font-medium tracking-wide text-ivory-50 uppercase"
      >
        <Phone size={16} />
        Call Now
      </a>
      <Link
        href="/contact"
        className="flex flex-1 items-center justify-center gap-2 bg-gold-500 py-4 text-sm font-medium tracking-wide text-navy-950 uppercase"
      >
        <CalendarCheck size={16} />
        Consultation
      </Link>
    </div>
  );
}
