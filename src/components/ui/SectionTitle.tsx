interface SectionTitleProps {
  subtitle?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionTitle({
  subtitle,
  title,
  description,
  align = "center",
}: SectionTitleProps) {
  return (
    <div
      className={`
        max-w-3xl mb-12
        ${align === "center" ? "mx-auto text-center" : "text-left"}
      `}
    >
      {subtitle && (
        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-(--primary)">
          {subtitle}
        </p>
      )}

      <h2 className="text-3xl md:text-4xl font-bold text-(--heading)">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-base md:text-lg leading-relaxed text-(--text)">
          {description}
        </p>
      )}
    </div>
  );
}