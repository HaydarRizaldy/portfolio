import type { Metadata } from "next";
import { Container } from "@/components/container";
import { Button } from "@/components/button";

export const metadata: Metadata = {
  title: "Page not found — Haydar Rizaldy",
  robots: { index: false, follow: false },
};

/** Branded fallback for unknown URLs instead of the framework default. */
export default function NotFound() {
  return (
    <main id="main" className="flex-1">
      <Container className="py-24 sm:py-32">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
          404
        </p>
        <h1 className="mt-4 max-w-2xl font-display text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
          This page isn&apos;t here.
        </h1>
        <p className="mt-4 max-w-prose text-base text-muted">
          The link may be out of date. The projects and the rest of the site are
          still where you left them.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/" variant="primary">
            Back home
          </Button>
          <Button href="/projects" variant="outline">
            Browse projects
          </Button>
          <Button href="/about" variant="outline">
            About
          </Button>
        </div>
      </Container>
    </main>
  );
}
