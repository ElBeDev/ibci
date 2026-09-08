export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  size = "md",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  size?: "md" | "lg";
}) {
  const alignClass = align === "center" ? "mx-auto text-center" : "text-left";
  const titleColor = tone === "dark" ? "text-forest-950" : "text-cream-50";
  const descColor = tone === "dark" ? "text-ink-500" : "text-cream-50/70";
  const eyebrowColor = tone === "dark" ? "text-forest-700" : "text-lime-400";
  const titleSize =
    size === "lg"
      ? "text-4xl sm:text-5xl lg:text-[56px] lg:leading-[1.05]"
      : "text-3xl sm:text-[40px] sm:leading-[1.1]";

  return (
    <div className={`max-w-2xl ${alignClass}`}>
      {eyebrow && (
        <p className={`mb-4 text-[13px] font-bold ${eyebrowColor}`}>{eyebrow}</p>
      )}
      <h2 className={`font-extrabold tracking-tight ${titleSize} ${titleColor}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-base leading-relaxed sm:text-[17px] ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );
}
