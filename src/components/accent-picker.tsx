"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

type AccentColors = {
  hue: number;
  light: string;
  dark: string;
  softLight: string;
  softDark: string;
};

const DEFAULT_HUE = 174; // original teal
const PRESETS = [
  { hue: DEFAULT_HUE, label: "Original teal", color: "var(--accent)" },
  { hue: 212, label: "Blue", color: "hsl(212 78% 42%)" },
  { hue: 265, label: "Violet", color: "hsl(265 78% 42%)" },
  { hue: 155, label: "Emerald", color: "hsl(155 78% 42%)" },
  { hue: 35, label: "Amber", color: "hsl(35 78% 42%)" },
  { hue: 348, label: "Rose", color: "hsl(348 78% 42%)" },
] as const;

function colorsForHue(hue: number): AccentColors {
  return {
    hue,
    light: `hsl(${hue} 78% 28%)`,
    dark: `hsl(${hue} 78% 58%)`,
    softLight: `hsl(${hue} 45% 92%)`,
    softDark: `hsl(${hue} 38% 16%)`,
  };
}

// Tiny external store for the slider value. Reading it through
// useSyncExternalStore keeps the server and first client render identical.
let currentHue = DEFAULT_HUE;
const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
const getSnapshot = () => currentHue;
const getServerSnapshot = () => DEFAULT_HUE;
const setHue = (hue: number) => {
  currentHue = hue;
  listeners.forEach((listener) => listener());
};

/**
 * Live accent-colour control. It sets four theme-specific CSS variables, so
 * the light/dark switch keeps working and the original teal is the default
 * (the CSS fallbacks). Nothing else in the design changes.
 */
export function AccentPicker() {
  const [open, setOpen] = useState(false);
  const hue = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const sliderRef = useRef<HTMLInputElement>(null);

  const paint = (colors: AccentColors) => {
    const root = document.documentElement;
    root.style.setProperty("--accent-light", colors.light);
    root.style.setProperty("--accent-dark", colors.dark);
    root.style.setProperty("--accent-soft-light", colors.softLight);
    root.style.setProperty("--accent-soft-dark", colors.softDark);
  };

  // Restore after hydration with the same values the pre-paint script applied.
  useEffect(() => {
    try {
      // Storage can throw (blocked cookies, some private modes): keep the teal.
      const saved = localStorage.getItem("accent-colors");
      if (!saved) return;
      const colors = JSON.parse(saved) as AccentColors;
      if (Number.isFinite(colors.hue)) setHue(colors.hue);
      paint(colors);
    } catch {
      // Ignore a malformed saved value and keep the original teal.
    }
  }, []);

  // Move keyboard focus into the popover when it opens.
  useEffect(() => {
    if (open) sliderRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const close = () => {
      setOpen(false);
      triggerRef.current?.focus();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const apply = (value: number) => {
    const colors = colorsForHue(value);
    setHue(value);
    paint(colors);
    try {
      localStorage.setItem("accent-colors", JSON.stringify(colors));
    } catch {
      // Storage disabled — the colour still applies for this session.
    }
  };

  const reset = () => {
    const root = document.documentElement;
    ["--accent-light", "--accent-dark", "--accent-soft-light", "--accent-soft-dark"].forEach((key) =>
      root.style.removeProperty(key),
    );
    try {
      localStorage.removeItem("accent-colors");
    } catch {
      // Storage disabled — nothing saved to clear.
    }
    setHue(DEFAULT_HUE);
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((wasOpen) => !wasOpen)}
        aria-label="Change accent colour"
        aria-expanded={open}
        aria-controls="accent-picker-popover"
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-ink/40"
      >
        <span
          aria-hidden="true"
          className="size-4 rounded-full border border-line"
          style={{ backgroundColor: "var(--accent)" }}
        />
      </button>

      {open && (
        <div
          id="accent-picker-popover"
          role="dialog"
          aria-label="Accent colour"
          // Phones: pinned under the header, full width, so it never runs off-screen.
          className="fixed inset-x-4 top-[4.5rem] z-50 rounded-lg border border-line bg-surface p-4 shadow-xl sm:absolute sm:inset-x-auto sm:right-0 sm:top-12 sm:w-64"
        >
          <p className="text-xs font-semibold text-muted">Accent colour</p>
          <input
            ref={sliderRef}
            type="range"
            min={0}
            max={360}
            value={hue}
            onChange={(event) => apply(Number(event.target.value))}
            aria-label="Accent hue"
            className="mt-3 w-full cursor-pointer"
            style={{ accentColor: "var(--accent)" }}
          />
          <div className="mt-3 flex flex-wrap gap-2">
            {PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                // The teal swatch restores the original palette exactly, not
                // a computed approximation of it.
                onClick={() => (preset.hue === DEFAULT_HUE ? reset() : apply(preset.hue))}
                aria-label={`${preset.label} accent`}
                aria-pressed={hue === preset.hue}
                className={`size-6 rounded-full border transition-[transform,box-shadow] hover:scale-110 active:scale-90 ${
                  hue === preset.hue
                    ? "border-ink ring-2 ring-accent/30 ring-offset-2 ring-offset-surface"
                    : "border-line"
                }`}
                style={{ backgroundColor: preset.color }}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={reset}
            className="mt-4 text-xs text-muted underline-offset-4 hover:text-ink hover:underline"
          >
            Reset to original teal
          </button>
        </div>
      )}
    </div>
  );
}
