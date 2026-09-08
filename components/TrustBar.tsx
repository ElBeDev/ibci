import { BadgeCheck, Building2, MapPin, ShieldCheck } from "lucide-react";
import { Container } from "./Container";
import { BUSINESS } from "@/lib/site-data";

const ITEMS = [
  { icon: MapPin, label: "Serving Atlanta, Georgia" },
  { icon: BadgeCheck, label: `Established in ${BUSINESS.foundedYear}` },
  { icon: Building2, label: "Individual & Business Tax Support" },
  { icon: ShieldCheck, label: "Personalized Professional Service" },
];

export function TrustBar() {
  return (
    <div className="border-y border-navy-900/10 bg-ivory-200/60">
      <Container className="grid grid-cols-2 gap-6 py-8 sm:grid-cols-4 sm:gap-4">
        {ITEMS.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex flex-col items-center gap-2 text-center sm:flex-row sm:text-left"
          >
            <Icon size={20} className="shrink-0 text-gold-600" strokeWidth={1.75} />
            <span className="text-sm font-medium text-navy-900">{label}</span>
          </div>
        ))}
      </Container>
    </div>
  );
}
