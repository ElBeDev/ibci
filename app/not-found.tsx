import Image from "next/image";
import Link from "next/link";
import { IMAGES } from "@/lib/images";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[85dvh] flex-col items-center justify-center bg-black px-5 pt-20 text-center text-white">
      <Image src={IMAGES.darkCurves.src} alt="" fill sizes="100vw" className="-z-10 object-cover" />
      <h1 className="text-[36px] leading-tight">Page not found</h1>
      <p className="mt-4 text-[19px]">
        The page you are looking for doesn&rsquo;t exist or has been moved.
      </p>
      <Link href="/" className="mt-6 font-normal underline underline-offset-4">
        Return to homepage
      </Link>
    </section>
  );
}
