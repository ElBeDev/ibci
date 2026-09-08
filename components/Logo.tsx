import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <span
        aria-hidden
        className="flex h-8 w-8 items-center justify-center rounded-xl bg-forest-900 text-[11px] font-extrabold tracking-tight text-lime-400"
      >
        IBC
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-[15px] font-bold tracking-tight text-heading">
          International Business
        </span>
        <span className="text-[11px] font-medium tracking-wide text-ink-500">
          Communications, Inc.
        </span>
      </span>
    </Link>
  );
}
