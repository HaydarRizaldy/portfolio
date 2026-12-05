import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "outline" | "ghost";
type Size = "md" | "sm";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-[color,background-color,border-color,transform] duration-150 active:scale-[0.97]";

/** TODO(M1 review): button radius/weight not final until the user picks a direction. */
const variants: Record<Variant, string> = {
  primary: "bg-ink text-background hover:bg-accent",
  outline: "border border-line bg-surface text-ink hover:border-ink/50",
  ghost: "text-ink hover:bg-ink/[0.05]",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-6 text-sm",
  sm: "h-9 px-4 text-sm",
};

function isExternal(href: string) {
  return (
    href.startsWith("mailto:") ||
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.endsWith(".pdf") // static file: a plain link, not client-side navigation
  );
}

export function Button({
  href,
  variant = "primary",
  size = "md",
  className = "",
  download,
  children,
}: {
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  /** Static file to save rather than a page to open; the value is the saved file name. */
  download?: string;
  children: ReactNode;
}) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (download) {
    return (
      <a href={href} download={download} className={classes}>
        {children}
      </a>
    );
  }

  if (isExternal(href)) {
    return (
      <a
        href={href}
        className={classes}
        {...(href.startsWith("http") || href.endsWith(".pdf")
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
