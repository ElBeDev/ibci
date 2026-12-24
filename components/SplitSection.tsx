import { ReactNode } from "react";
import { Container } from "./Container";

const TONES = {
  white: "bg-white text-ink",
  mist: "bg-mist text-ink",
  ink: "bg-ink text-white",
};

/** Heading on the left half, content on the right half. Stacks below lg. */
export function SplitSection({
  id,
  title,
  aside,
  children,
  below,
  tone = "white",
}: {
  id?: string;
  title: string;
  aside?: ReactNode;
  children: ReactNode;
  below?: ReactNode;
  tone?: keyof typeof TONES;
}) {
  return (
    <section id={id} className={`scroll-mt-20 py-16 lg:py-24 ${TONES[tone]}`}>
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <h2 className="max-w-[32ch] text-[28px] leading-[1.2] text-balance lg:text-[36px]">
              {title}
            </h2>
            {aside}
          </div>
          <div className="space-y-7 text-[17px] leading-[1.55] lg:text-[19px]">{children}</div>
        </div>
        {below}
      </Container>
    </section>
  );
}
