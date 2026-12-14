"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@manabi/ui";
import {
  NAV_ITEMS,
  STUDY_SECTIONS,
  levelClassName,
  levelHref,
  levelMeta,
  navItemActive,
  navItemHref,
  navSection,
  type JlptLevel,
  type NavItem,
} from "@manabi/content";
import { currentStreak, dayKey, useProgress } from "@/lib/store";
import { usePrefs } from "@/lib/prefs";
import { useActiveLevel } from "@/lib/level";
import { useSessionActive } from "@/lib/session-guard";
import { BrandMark, Wordmark } from "./brand-mark";
import { LevelList, LevelRail } from "./level-switcher";
import { PageTransition } from "./page-transition";
import { RouteProgress } from "./route-progress";
import { ThemeToggle } from "./theme-toggle";

/* ------------------------------------------------------------------ *
 * Kerangka aplikasi 「ノート」Buku Catatan
 *
 * Rail kiri bekerja seperti indeks buku catatan: tiga tujuan utama
 * (Hari ini, Peta belajar, Latihan) dan materi yang dikelompokkan menurut
 * urutan belajar (Aksara → Bahasa → Keterampilan). Kamus menjadi kolom cari
 * di bilah atas; Pengaturan & Tentang ada di kaki rail.
 * ------------------------------------------------------------------ */

const item = (id: string) => NAV_ITEMS.find((entry) => entry.id === id) as NavItem;

/* ------------------------------------------------------------------ *
 * Ikon garis sederhana (tanpa dependensi)
 * ------------------------------------------------------------------ */
function Icon({ name, className }: { name: "search" | "menu" | "gear" | "close"; className?: string }) {
  const paths: Record<typeof name, string> = {
    search: "M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14Zm5-2 4.5 4.5",
    menu: "M4 7h16M4 12h16M4 17h10",
    gear: "M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm7.4-2.1.1-1.4-.1-1.4 2-1.6-2-3.4-2.4 1a7.6 7.6 0 0 0-2.4-1.4L14.2 2h-4l-.4 2.7a7.6 7.6 0 0 0-2.4 1.4l-2.4-1-2 3.4 2 1.6-.1 1.4.1 1.4-2 1.6 2 3.4 2.4-1a7.6 7.6 0 0 0 2.4 1.4l.4 2.7h4l.4-2.7a7.6 7.6 0 0 0 2.4-1.4l2.4 1 2-3.4-2-1.6Z",
    close: "M6 6l12 12M18 6 6 18",
  };
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("h-[18px] w-[18px]", className)}
    >
      <path d={paths[name]} />
    </svg>
  );
}

/* ------------------------------------------------------------------ *
 * Sheet (mobile)
 * ------------------------------------------------------------------ */
interface SheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

function Sheet({ open, onClose, title, children }: SheetProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-end lg:hidden" role="dialog" aria-modal="true" aria-label={title}>
      <button
        type="button"
        aria-label="Tutup"
        className="animate-overlay-in absolute inset-0 bg-fg/35"
        onClick={onClose}
      />
      <div className="animate-sheet-up relative max-h-[84vh] overflow-y-auto rounded-t-xl border-t border-border bg-surface px-4 pb-[calc(env(safe-area-inset-bottom)+1.25rem)] pt-4 shadow-overlay">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-h2 font-black text-fg">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="grid h-11 w-11 place-items-center rounded-lg text-fg-muted hover:bg-surface-muted hover:text-fg"
          >
            <Icon name="close" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Rail desktop
 * ------------------------------------------------------------------ */
function Glyph({ glyph, active }: { glyph: string; active: boolean }) {
  return (
    <span
      lang="ja"
      aria-hidden="true"
      className={cn(
        "jp-serif grid h-6 w-6 shrink-0 place-items-center rounded-[3px] border text-[13px] font-bold leading-none transition-colors",
        active ? "border-level bg-level text-level-contrast" : "border-rule bg-surface text-fg-muted",
      )}
    >
      {glyph}
    </span>
  );
}

function RailLink({ level, entry, pathname }: { level: JlptLevel; entry: NavItem; pathname: string }) {
  const active = navItemActive(pathname, level, entry);
  return (
    <Link
      href={navItemHref(level, entry)}
      aria-current={active ? "page" : undefined}
      className={cn(
        "rail-link relative flex h-9 items-center gap-2.5 rounded-md pl-3 pr-2 text-[14px] transition-colors",
        active
          ? "bg-level-soft font-bold text-level"
          : "font-medium text-fg-muted hover:bg-surface-muted hover:text-fg",
      )}
    >
      {active ? <span aria-hidden="true" className="absolute inset-y-1.5 left-0 w-[3px] rounded-full bg-level" /> : null}
      <Glyph glyph={entry.glyph} active={active} />
      <span className="min-w-0 flex-1 truncate">{entry.label}</span>
      {entry.badge ? (
        <span className="shrink-0 rounded-sm bg-shu-soft px-1.5 py-0.5 text-[11px] font-bold text-coral-strong">
          {entry.badge}
        </span>
      ) : null}
    </Link>
  );
}

function RailGroup({ label, japanese, children }: { label: string; japanese?: string; children: React.ReactNode }) {
  return (
    <div className="mt-4">
      <p className="rail-label flex items-baseline gap-2 px-3 pb-1">
        <span className="text-[12.5px] font-bold text-fg">{label}</span>
        {japanese ? (
          <span lang="ja" className="jp-serif text-[11px] text-fg-subtle">
            {japanese}
          </span>
        ) : null}
      </p>
      <ul className="space-y-px">{children}</ul>
    </div>
  );
}

function DailyGoal() {
  const progress = useProgress();
  const [prefs] = usePrefs();
  const today = progress.activity[dayKey()] ?? 0;
  const goal = Math.max(1, prefs.dailyGoal);
  const pct = Math.min(100, Math.round((today / goal) * 100));
  const done = today >= goal;

  return (
    <div className="px-1">
      <div className="flex items-baseline justify-between gap-2 text-[12.5px]">
        <span className="font-bold text-fg">Target hari ini</span>
        <span className="tnum font-bold text-fg-muted">
          {Math.min(today, goal)}/{goal}
        </span>
      </div>
      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-inset">
        <div className={cn("progress-fill h-full rounded-full", done ? "bg-success" : "bg-level")} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function DesktopRail({ pathname, level }: { pathname: string; level: JlptLevel }) {
  const latihan = navSection("latihan")?.items ?? [];

  return (
    <aside className="sticky top-0 hidden h-dvh w-[264px] shrink-0 flex-col border-r border-border bg-surface lg:flex">
      <div className="px-4 pb-3 pt-5">
        <Link href="/" className="inline-flex rounded-md" aria-label="Beranda Manabi">
          <Wordmark />
        </Link>
        <div className="mt-4">
          <LevelRail />
        </div>
      </div>

      <nav
        className="min-h-0 flex-1 overflow-y-auto px-3 pb-4 [scrollbar-width:thin]"
        aria-label="Navigasi utama"
      >
        <ul className="space-y-px">
          <li>
            <RailLink level={level} entry={item("hari-ini")} pathname={pathname} />
          </li>
          <li>
            <RailLink level={level} entry={item("peta")} pathname={pathname} />
          </li>
        </ul>

        {STUDY_SECTIONS.map((section) => (
          <RailGroup key={section.id} label={section.label} japanese={section.japanese}>
            {section.items.map((entry) => (
              <li key={entry.id}>
                <RailLink level={level} entry={entry} pathname={pathname} />
              </li>
            ))}
          </RailGroup>
        ))}

        <RailGroup label="Latihan" japanese="練習">
          {latihan.map((entry) => (
            <li key={entry.id}>
              <RailLink level={level} entry={entry} pathname={pathname} />
            </li>
          ))}
        </RailGroup>
      </nav>

      <div className="shrink-0 border-t border-border px-3 py-3">
        <DailyGoal />
        <div className="mt-3 flex items-center gap-1 text-[12.5px] font-medium">
          {(["pengaturan", "tentang"] as const).map((id) => {
            const entry = item(id);
            const active = navItemActive(pathname, level, entry);
            return (
              <Link
                key={id}
                href={entry.path}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-md px-2 py-1 transition-colors",
                  active ? "bg-surface-muted font-bold text-fg" : "text-fg-muted hover:bg-surface-muted hover:text-fg",
                )}
              >
                {entry.label}
              </Link>
            );
          })}
        </div>
      </div>
    </aside>
  );
}

/* ------------------------------------------------------------------ *
 * Bilah atas
 * ------------------------------------------------------------------ */
function useCrumbs(pathname: string, level: JlptLevel) {
  const active = NAV_ITEMS.find((entry) => navItemActive(pathname, level, entry));
  const sub = active?.sub?.find((s) => pathname.startsWith(levelHref(level, s.path)));
  return { active, sub };
}

function DictionarySearch({ className }: { className?: string }) {
  const router = useRouter();
  const [value, setValue] = useState("");
  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const q = value.trim();
    router.push(q ? `/dictionary?q=${encodeURIComponent(q)}` : "/dictionary");
  };
  return (
    <form role="search" onSubmit={onSubmit} className={cn("relative", className)}>
      <label htmlFor="top-search" className="sr-only">
        Cari di kamus
      </label>
      <Icon name="search" className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-fg-subtle" />
      <input
        id="top-search"
        type="search"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Cari kata, kanji, atau pola…"
        className="h-9 w-full rounded-lg border border-border bg-surface-muted pl-8 pr-3 text-[13.5px] text-fg placeholder:text-fg-subtle focus:border-accent focus:bg-surface focus:outline-none"
      />
    </form>
  );
}

function Streak() {
  const progress = useProgress();
  const streak = currentStreak(progress);
  return (
    <span
      className="tnum inline-flex h-9 items-center gap-1.5 rounded-lg px-2 text-[13px] font-bold text-fg-muted"
      title="Hari belajar beruntun"
    >
      <span lang="ja" aria-hidden="true" className="hanko h-5 w-5 text-[11px]">
        連
      </span>
      {streak} hari
    </span>
  );
}

function Topbar({ pathname, level }: { pathname: string; level: JlptLevel }) {
  const { active, sub } = useCrumbs(pathname, level);
  const onDictionary = pathname.startsWith("/dictionary");

  return (
    <header className="sticky top-0 z-30 hidden h-14 items-center justify-between gap-4 border-b border-border bg-paper/90 px-8 backdrop-blur lg:flex">
      <nav aria-label="Lokasi" className="flex min-w-0 items-center gap-2 text-[13.5px]">
        <Link href={levelHref(level)} className="tnum font-bold text-level hover:underline">
          {level}
        </Link>
        <span aria-hidden="true" className="text-fg-subtle">
          /
        </span>
        <span className={cn("truncate", sub ? "text-fg-muted" : "font-bold text-fg")}>
          {active?.label ?? "Manabi"}
        </span>
        {sub ? (
          <>
            <span aria-hidden="true" className="text-fg-subtle">
              /
            </span>
            <span className="truncate font-bold text-fg">{sub.label}</span>
          </>
        ) : null}
      </nav>
      <div className="flex items-center gap-2">
        {onDictionary ? null : <DictionarySearch className="w-[280px]" />}
        <Streak />
        <ThemeToggle compact />
      </div>
    </header>
  );
}

function MobileTopBar({ level, onOpenLevel }: { level: JlptLevel; onOpenLevel: () => void }) {
  const meta = levelMeta(level);
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-paper/95 backdrop-blur lg:hidden">
      <div className="flex h-14 items-center justify-between gap-2 px-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <Link href="/" aria-label="Beranda Manabi" className="rounded-md">
            <BrandMark size={30} />
          </Link>
          <button
            type="button"
            onClick={onOpenLevel}
            aria-label={`Ganti level, sekarang ${level}`}
            className="flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 text-[13px] font-bold text-fg"
          >
            <span className="tnum text-level">{level}</span>
            <span className="text-fg-muted">{meta.name}</span>
            <span aria-hidden="true" className="text-[10px] text-fg-subtle">
              ▾
            </span>
          </button>
        </div>
        <div className="flex items-center gap-0.5">
          <Streak />
          <Link
            href="/settings"
            aria-label="Pengaturan"
            className="grid h-11 w-11 place-items-center rounded-lg text-fg-muted hover:bg-surface-muted hover:text-fg"
          >
            <Icon name="gear" />
          </Link>
        </div>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ *
 * Navigasi bawah (mobile)
 * ------------------------------------------------------------------ */
function MobileBottomNav({
  pathname,
  level,
  practiceOpen,
  onOpenPractice,
}: {
  pathname: string;
  level: JlptLevel;
  practiceOpen: boolean;
  onOpenPractice: () => void;
}) {
  const latihan = navSection("latihan")?.items ?? [];
  const inPractice = latihan.some((entry) => navItemActive(pathname, level, entry));
  const inStudy =
    pathname === levelHref(level) ||
    STUDY_SECTIONS.some((section) => section.items.some((entry) => navItemActive(pathname, level, entry)));

  const tabs: Array<{ key: string; label: string; glyph: string; href?: string; active: boolean; onClick?: () => void }> = [
    { key: "hari-ini", label: "Hari ini", glyph: "今", href: "/dashboard", active: pathname === "/dashboard" },
    { key: "belajar", label: "Belajar", glyph: "学", href: levelHref(level), active: inStudy },
    { key: "latihan", label: "Latihan", glyph: "問", active: practiceOpen || inPractice, onClick: onOpenPractice },
    { key: "kamus", label: "Kamus", glyph: "辞", href: "/dictionary", active: pathname.startsWith("/dictionary") },
  ];

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
      aria-label="Navigasi bawah"
    >
      <ul className="grid grid-cols-4">
        {tabs.map((tab) => {
          const content = (
            <>
              <span
                lang="ja"
                aria-hidden="true"
                className={cn(
                  "jp-serif grid h-7 w-7 place-items-center rounded-[3px] border text-[15px] font-bold leading-none",
                  tab.active ? "border-level bg-level text-level-contrast" : "border-rule text-fg-muted",
                )}
              >
                {tab.glyph}
              </span>
              <span>{tab.label}</span>
            </>
          );
          const cls = cn(
            "flex min-h-[60px] w-full flex-col items-center justify-center gap-1 py-1.5 text-[12px] font-bold transition-colors",
            tab.active ? "text-level" : "text-fg-muted",
          );
          return (
            <li key={tab.key}>
              {tab.href ? (
                <Link href={tab.href} aria-current={tab.active ? "page" : undefined} className={cls}>
                  {content}
                </Link>
              ) : (
                <button type="button" onClick={tab.onClick} aria-expanded={practiceOpen} className={cls}>
                  {content}
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function SheetLinks({ level, items, onNavigate }: { level: JlptLevel; items: NavItem[]; onNavigate: () => void }) {
  return (
    <ul className="divide-y divide-border overflow-hidden rounded-lg border border-border">
      {items.map((entry) => (
        <li key={entry.id}>
          <Link
            href={navItemHref(level, entry)}
            onClick={onNavigate}
            className="flex min-h-[60px] items-center gap-3 bg-surface px-3 py-2.5 transition-colors hover:bg-surface-muted"
          >
            <span lang="ja" aria-hidden="true" className="genko jp-serif h-10 w-10 shrink-0 rounded-[3px] text-lg font-bold text-fg">
              {entry.glyph}
            </span>
            <span className="min-w-0">
              <span className="block text-[14.5px] font-bold text-fg">{entry.label}</span>
              <span className="mt-0.5 block text-[12.5px] leading-snug text-fg-muted">{entry.description}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ *
 * Shell
 * ------------------------------------------------------------------ */
export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "/";
  const { level } = useActiveLevel();
  const session = useSessionActive();
  const [menu, setMenu] = useState<null | "latihan" | "level">(null);
  const closeMenu = useCallback(() => setMenu(null), []);

  useEffect(() => {
    setMenu(null);
  }, [pathname]);

  if (pathname === "/") {
    return (
      <div className={cn(levelClassName(level), "min-h-screen")}>
        <RouteProgress />
        <PageTransition>{children}</PageTransition>
      </div>
    );
  }

  return (
    <div className={cn(levelClassName(level), "min-h-screen bg-paper text-fg")}>
      <RouteProgress />
      <div className="flex w-full">
        <div className={session.active ? "hidden" : "contents"}>
          <DesktopRail pathname={pathname} level={level} />
        </div>
        <div className="min-w-0 flex-1">
          <div className={session.active ? "hidden" : "contents"}>
            <MobileTopBar level={level} onOpenLevel={() => setMenu("level")} />
            <Topbar pathname={pathname} level={level} />
          </div>
          <main
            className={cn(
              "mx-auto w-full px-4 pt-5 sm:px-6 lg:px-10",
              session.active ? "max-w-[1040px] pb-10 md:py-8" : "max-w-[1180px] pb-28 lg:pb-16 lg:pt-8",
            )}
          >
            <PageTransition>{children}</PageTransition>
          </main>
        </div>
      </div>

      {!session.active ? (
        <>
          <MobileBottomNav
            pathname={pathname}
            level={level}
            practiceOpen={menu === "latihan"}
            onOpenPractice={() => setMenu((current) => (current === "latihan" ? null : "latihan"))}
          />

          <Sheet open={menu === "latihan"} onClose={closeMenu} title="Latihan">
            <SheetLinks level={level} items={navSection("latihan")?.items ?? []} onNavigate={closeMenu} />
          </Sheet>

          <Sheet open={menu === "level"} onClose={closeMenu} title="Pilih level">
            <LevelList onPick={closeMenu} />
            <p className="mt-4 text-caption leading-relaxed text-fg-muted">
              Materi tiap level terpisah. Progres dihitung per level.
            </p>
          </Sheet>
        </>
      ) : null}
    </div>
  );
}
