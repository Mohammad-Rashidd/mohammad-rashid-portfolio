import { Link } from "react-router";
import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  to?: string;
  href?: string;
  variant?: "primary" | "outline";
  className?: string;
  download?: boolean;
}

function Button({
  children,
  to,
  href,
  variant = "outline",
  className = "",
  download = false,
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-3 border px-6 py-3 font-mono text-xs font-medium tracking-widest uppercase transition-all duration-300";

  const variantStyles =
    variant === "primary"
      ? "border-[var(--color-text)] bg-[var(--color-text)] text-[var(--color-bg)] hover:bg-transparent hover:text-[var(--color-text)]"
      : "border-[var(--color-border)] text-[var(--color-text)] hover:bg-[var(--color-text)] hover:text-[var(--color-bg)]";

  const styles = `${baseStyles} ${variantStyles} ${className}`;

  if (to) {
    return (
      <Link to={to} className={styles}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={styles}
        download={download || undefined}
        target={download ? undefined : "_blank"}
        rel={download ? undefined : "noopener noreferrer"}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={styles}>
      {children}
    </button>
  );
}

export default Button;
