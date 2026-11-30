import type { TechnicalNote } from "@/content/technical-notes";

/**
 * Native <details> walkthrough — no JS, keyboard-accessible by default, and
 * closed initially so the case study stays skimmable.
 */
export function TechnicalNotes({ note }: { note: TechnicalNote }) {
  return (
    <>
      <p className="mt-4 max-w-prose text-sm text-muted">{note.intro}</p>
      <ol className="mt-6 space-y-3">
        {note.steps.map((step, i) => (
          <li
            key={step.title}
            className="rounded-xl border border-line bg-surface/60 transition-colors hover:border-ink/30"
          >
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center gap-3 p-4 text-sm font-medium text-ink marker:content-none">
                <span
                  aria-hidden="true"
                  className="grid size-6 shrink-0 place-items-center rounded-full bg-accent-soft font-mono text-xs text-accent"
                >
                  {i + 1}
                </span>
                <span className="flex-1">{step.title}</span>
                <span
                  aria-hidden="true"
                  className="text-muted transition-transform duration-150 group-open:rotate-90"
                >
                  ›
                </span>
              </summary>
              <p className="border-t border-line/60 px-4 pb-4 pt-3 pl-[3.25rem] text-sm leading-relaxed text-muted">
                {step.detail}
              </p>
            </details>
          </li>
        ))}
      </ol>
    </>
  );
}
