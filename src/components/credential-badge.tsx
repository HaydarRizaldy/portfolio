import Link from "next/link";

/**
 * Compact, verified credential link. Used on Home and About to surface the
 * IEEE publication instead of leaving it buried in one case study.
 */
export function CredentialBadge({
  label,
  href,
}: {
  label: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group inline-flex max-w-full items-center gap-3 rounded-2xl border sm:rounded-full border-line bg-surface px-4 py-2 text-sm text-ink transition-colors hover:border-accent/50"
    >
      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accent" />
      <span className="min-w-0">{label}</span>
      <span
        aria-hidden="true"
        className="shrink-0 text-accent transition-transform duration-150 group-hover:translate-x-0.5"
      >
        ↗
      </span>
    </Link>
  );
}
