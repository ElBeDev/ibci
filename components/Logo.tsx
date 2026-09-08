import Link from "next/link";

export function Logo({ light = false }: { light?: boolean }) {
  const text = light ? "text-cream-50" : "text-forest-950";
  const sub = light ? "text-cream-50/60" : "text-ink-500";
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <span
        aria-hidden
        className={`flex h-8 w-8 items-center justify-center rounded-lg ${
          light ? "bg-lime-400 text-forest-950" : "bg-forest-900 text-lime-400"
        } text-[11px] font-extrabold tracking-tight`}
      >
        IBC
      </span>
      <span className="flex flex-col leading-none">
        <span className={`text-[15px] font-bold tracking-tight ${text}`}>
          International Business
        </span>
        <span className={`text-[11px] font-medium tracking-wide ${sub}`}>
          Communications, Inc.
        </span>
      </span>
    </Link>
  );
}
