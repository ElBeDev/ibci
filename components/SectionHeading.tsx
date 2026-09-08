export function SectionHeading({
  as: Tag = "h2",
  title,
  description,
  align = "left",
  tone = "dark",
  size = "md",
  className = "",
}: {
  as?: "h1" | "h2";
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  size?: "md" | "lg";
  className?: string;
}) {
  const alignClass = align === "center" ? "mx-auto text-center" : "text-left";
  const titleColor = tone === "dark" ? "text-heading" : "text-paper";
  const descColor = tone === "dark" ? "text-ink-500" : "text-paper/70";
  const titleSize =
    size === "lg"
      ? "text-4xl sm:text-5xl leading-[1.05]"
      : "text-3xl sm:text-[40px] leading-[1.1]";

  return (
    <div className={`max-w-2xl ${alignClass} ${className}`}>
      <Tag className={`font-extrabold tracking-tight ${titleSize} ${titleColor}`}>
        {title}
      </Tag>
      {description && (
        <p className={`mt-5 max-w-[65ch] text-base leading-relaxed sm:text-[17px] ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );
}
