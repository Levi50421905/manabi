"use client";

import Link from "next/link";
import { cn } from "@manabi/ui";
import {
  LEVEL_META,
  LEVEL_ORDER,
  STUDY_SECTIONS,
  availableLevels,
  levelHref,
  levelMeta,
  navItemHref,
  navSection,
  navSubHref,
  type NavItem,
} from "@manabi/content";
import { useProgress } from "@/lib/store";
import { useActiveLevel } from "@/lib/level";
import { levelDecks, moduleStatus, type ModuleStatus } from "@/lib/module-status";

/**
 * Peta belajar (目次) — daftar isi satu level.
 *
 * Materi tersusun sebagai bab yang memang berurutan: Aksara → Bahasa →
 * Keterampilan. Tiap baris menunjukkan ukuran materi dan seberapa jauh
 * sudah dipelajari, lalu Latihan menutup peta sebagai tempat menguji diri.
 */
export default function LevelMapPage() {
  const progress = useProgress();
  const { level } = useActiveLevel();
  const meta = levelMeta(level);
  const decks = levelDecks(level, progress);
  const overall = Math.round((decks.reviewed / Math.max(1, decks.total)) * 100);
  const latihan = navSection("latihan")?.items ?? [];

  return (
    <div className="pb-10">
      {/* ---------- Kepala level ---------- */}
      <header className="grid gap-6 border-b border-border pb-8 md:grid-cols-[auto_1fr] md:items-end md:gap-10">
        <div className="flex items-end gap-4">
          <span className="tnum text-[5.5rem] font-black leading-[0.8] tracking-[-0.06em] text-level sm:text-[7rem]">
            {level}
          </span>
          <span className="pb-1">
            <span className="block text-h2 font-black text-fg">{meta.name}</span>
            <span lang="ja" className="jp-serif mt-1 block text-lg font-bold text-fg-subtle">
              {meta.japanese}
            </span>
          </span>
        </div>
        <div className="max-w-[60ch]">
          <p className="text-body text-fg-muted">{meta.description}</p>
          <div className="mt-4 flex items-center gap-3">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface-inset">
              <div className="progress-fill h-full rounded-full bg-level" style={{ width: `${overall}%` }} />
            </div>
            <span className="tnum shrink-0 text-[13px] font-bold text-fg">{overall}%</span>
          </div>
          <p className="mt-1.5 text-[13px] text-fg-subtle">
            {decks.reviewed} dari {decks.total} kartu kosakata, kanji, dan pola pernah diulas · target {meta.hours}
          </p>
        </div>
      </header>

      {/* ---------- Bab materi ---------- */}
      <div className="mt-8 space-y-10">
        {STUDY_SECTIONS.map((section, index) => (
          <section key={section.id} aria-labelledby={`bab-${section.id}`}>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="tnum text-[13px] font-bold text-level">Bab {index + 1}</span>
              <h2 id={`bab-${section.id}`} className="text-h2 font-black text-fg">
                {section.label}
              </h2>
              <span lang="ja" className="jp-serif text-base font-bold text-fg-subtle">
                {section.japanese}
              </span>
            </div>
            {section.description ? (
              <p className="mt-1 text-[14px] text-fg-muted">{section.description}</p>
            ) : null}

            <ul className="mt-4 divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface shadow-soft">
              {section.items.map((entry) => (
                <ModuleRow
                  key={entry.id}
                  entry={entry}
                  href={navItemHref(level, entry)}
                  subLinks={entry.sub?.map((sub) => ({ label: sub.label, href: navSubHref(level, sub) }))}
                  status={moduleStatus(entry.id, level, progress, decks)}
                />
              ))}
            </ul>
          </section>
        ))}

        {/* ---------- Latihan ---------- */}
        <section aria-labelledby="bab-latihan">
          <div className="flex flex-wrap items-baseline gap-x-3">
            <h2 id="bab-latihan" className="text-h2 font-black text-fg">
              Latihan
            </h2>
            <span lang="ja" className="jp-serif text-base font-bold text-fg-subtle">
              練習
            </span>
          </div>
          <p className="mt-1 text-[14px] text-fg-muted">
            Kapan saja, dari bab mana pun. Soal diambil dari materi di atas dan Bank Soal.
          </p>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {latihan.map((entry) => (
              <Link
                key={entry.id}
                href={navItemHref(level, entry)}
                className="group flex items-start gap-3 rounded-xl border border-border bg-surface p-4 shadow-soft transition-colors hover:border-level/50"
              >
                <span lang="ja" aria-hidden="true" className="genko jp-serif h-11 w-11 shrink-0 rounded-[3px] text-xl font-bold text-fg">
                  {entry.glyph}
                </span>
                <span className="min-w-0">
                  <span className="block text-[15px] font-bold text-fg group-hover:text-level">{entry.label}</span>
                  <span className="mt-0.5 block text-[13px] leading-snug text-fg-muted">{entry.description}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* ---------- Jalur level ---------- */}
        <section aria-labelledby="jalur" className="border-t border-border pt-8">
          <h2 id="jalur" className="text-h3 font-bold text-fg">
            Jalur N5 sampai N1
          </h2>
          <ol className="mt-3 grid grid-cols-5 gap-1.5">
            {LEVEL_ORDER.map((item) => {
              const ready = availableLevels.includes(item);
              const active = item === level;
              const content = (
                <>
                  <span className="tnum block text-[15px] font-black">{item}</span>
                  <span className="mt-0.5 block truncate text-[12px]">
                    {ready ? LEVEL_META[item].name : "Disusun"}
                  </span>
                </>
              );
              const cls = cn(
                "block rounded-lg border px-2 py-2.5 text-center",
                active
                  ? "border-level bg-level-soft text-level"
                  : ready
                    ? "border-border bg-surface text-fg-muted hover:border-level/50"
                    : "border-dashed border-border text-fg-subtle",
              );
              return (
                <li key={item}>
                  {ready ? (
                    <Link href={levelHref(item)} className={cls} aria-current={active ? "page" : undefined}>
                      {content}
                    </Link>
                  ) : (
                    <span className={cls}>{content}</span>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      </div>
    </div>
  );
}

function ModuleRow({
  entry,
  href,
  subLinks,
  status,
}: {
  entry: NavItem;
  href: string;
  subLinks?: Array<{ label: string; href: string }>;
  status: ModuleStatus;
}) {
  return (
    <li className="relative grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-2 px-4 py-4 transition-colors hover:bg-surface-muted sm:grid-cols-[auto_1fr_220px] sm:px-5">
      <span
        lang="ja"
        aria-hidden="true"
        className="genko jp-serif h-14 w-14 rounded-[3px] text-[28px] font-bold leading-none text-fg"
      >
        {entry.glyph}
      </span>
      <div className="min-w-0">
        <h3 className="text-[16px] font-bold text-fg">
          <Link href={href} className="after:absolute after:inset-0 hover:text-level">
            {entry.label}
          </Link>
          {status.due > 0 ? (
            <span className="tnum ml-2 rounded-sm bg-shu-soft px-1.5 py-0.5 align-middle text-[12px] font-bold text-coral-strong">
              {status.due} jatuh tempo
            </span>
          ) : null}
        </h3>
        <p className="mt-0.5 text-[13.5px] leading-snug text-fg-muted">{entry.description}</p>
        {subLinks && subLinks.length > 1 ? (
          <p className="relative z-10 mt-1.5 flex flex-wrap gap-x-3 text-[13px] font-bold">
            {subLinks.map((sub) => (
              <Link key={sub.href} href={sub.href} className="text-level hover:underline">
                {sub.label}
              </Link>
            ))}
          </p>
        ) : null}
      </div>
      <div className="col-span-2 sm:col-span-1">
        <div className="flex items-baseline justify-between gap-2 text-[12.5px]">
          <span className="font-bold text-fg-muted">{status.size}</span>
          {status.pct !== null ? <span className="tnum font-bold text-fg">{status.pct}%</span> : null}
        </div>
        {status.pct !== null ? (
          <>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-inset">
              <div className="h-full rounded-full bg-level" style={{ width: `${status.pct}%` }} />
            </div>
            <p className="mt-1 text-[12px] text-fg-subtle">{status.progressLabel}</p>
          </>
        ) : (
          <p className="mt-1 text-[12px] text-fg-subtle">Dibuka bebas, tanpa urutan</p>
        )}
      </div>
    </li>
  );
}
