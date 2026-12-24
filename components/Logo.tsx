import Link from "next/link";
import { BUSINESS } from "@/lib/site-data";

export function Logo() {
  return (
    <Link
      href="/"
      aria-label={`${BUSINESS.legalName} home`}
      className="flex flex-col leading-none whitespace-nowrap text-white"
    >
      <span className="text-[19px] font-bold tracking-tight">International Business</span>
      <span className="mt-1 text-[13px] font-normal">Communications, Inc.</span>
    </Link>
  );
}
