import Image from "next/image";
import { Container } from "./Container";
import { Button } from "./Button";
import { IMAGES } from "@/lib/images";

export function CtaBand({
  title = "Let's talk about your tax and accounting needs.",
}: {
  title?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-black text-white">
      <Image
        src={IMAGES.darkCurves.src}
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover object-[50%_35%]"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-black via-black/70 to-transparent" />
      <Container className="flex flex-col items-start justify-between gap-8 py-16 lg:flex-row lg:items-center lg:py-20">
        <h2 className="max-w-[26ch] text-[28px] leading-[1.2] text-balance lg:max-w-none lg:text-[36px]">
          {title}
        </h2>
        <Button href="/contact">Schedule a Consultation</Button>
      </Container>
    </section>
  );
}
