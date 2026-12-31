interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
}

function SectionHeading({
  title,
  subtitle,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`mb-10 ${className}`}>
      {subtitle && (
        <p className="mono-text mb-3 text-[var(--color-muted)]">{subtitle}</p>
      )}

      <h2 className="display-heading text-5xl text-[var(--color-text)] sm:text-6xl md:text-7xl">
        {title}
      </h2>

      <div className="mt-5 h-px w-full bg-[var(--color-border)]" />
    </div>
  );
}

export default SectionHeading;
