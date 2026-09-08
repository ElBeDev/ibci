export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
}) {
  const alignClass = align === "center" ? "mx-auto text-center" : "text-left";
  const titleColor = tone === "dark" ? "text-navy-950" : "text-ivory-50";
  const descColor = tone === "dark" ? "text-ink-500" : "text-ivory-200/80";

  return (
    <div className={`max-w-2xl ${alignClass}`}>
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-gold-600 uppercase">
          {eyebrow}
        </p>
      )}
      <h2 className={`font-serif text-3xl leading-tight sm:text-4xl ${titleColor}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );
}
