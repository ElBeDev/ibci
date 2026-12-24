import { Container } from "./Container";

/** Grid of ruled title + description topics on a mist band. */
export function TopicGrid({
  title,
  topics,
}: {
  title: string;
  topics: { title: string; description: string }[];
}) {
  return (
    <section className="bg-mist py-16 lg:py-24">
      <Container>
        <h2 className="max-w-[32ch] text-[28px] leading-[1.2] text-balance lg:text-[36px]">
          {title}
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-y-14">
          {topics.map((topic) => (
            <div key={topic.title} className="border-t border-ink pt-5">
              <h3 className="text-[21px] leading-snug">{topic.title}</h3>
              <p className="mt-3 max-w-[48ch] text-[17px] leading-[1.55] text-body">
                {topic.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
