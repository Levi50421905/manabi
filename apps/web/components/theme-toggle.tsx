"use client";

import { useEffect, useState } from "react";
import { cn } from "@manabi/ui";
import { updatePrefs, usePrefs } from "@/lib/prefs";

/**
 * Tombol tema terang/gelap. Dipakai di kerangka aplikasi dan halaman beranda.
 * Status gelap dibaca dari class di <html> supaya konsisten dengan ThemeSync
 * dan skrip anti-flicker di layout.
 */
export function ThemeToggle({ compact = false, className }: { compact?: boolean; className?: string }) {
  const [prefs] = usePrefs();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, [prefs.theme]);

  const toggle = () => {
    const next = isDark ? "light" : "dark";
    updatePrefs({ theme: next });
    document.documentElement.classList.toggle("dark", next === "dark");
    setIsDark(!isDark);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Ganti ke tema terang (kertas)" : "Ganti ke tema gelap (papan tulis)"}
      className={cn(
        "group inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-border bg-surface px-3 text-caption font-bold text-fg-muted transition-colors hover:border-border-strong hover:text-fg",
        compact && "w-9 px-0",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="text-base leading-none transition-transform duration-300 group-hover:rotate-12"
      >
        {isDark ? "☀" : "☾"}
      </span>
      {compact ? null : <span>{isDark ? "Kertas" : "Papan tulis"}</span>}
    </button>
  );
}
