"use client";

import Link from "next/link";
import { STUDY_SECTIONS, levelHref, levelMeta, navItemHref } from "@manabi/content";
import { cn } from "@manabi/ui";
import { currentStreak, dayKey, levelFromXp, resetProgress, useProgress } from "@/lib/store";
import { usePrefs } from "@/lib/prefs";
import { useActiveLevel } from "@/lib/level";
import { dailyCards } from "@/lib/daily-card";
import { levelDecks, moduleStatus } from "@/lib/module-status";

const DAY_LABELS = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

function formatToday(): string {
  return new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "long" }).format(new Date());
}

interface Task {
  key: string;
  done: boolean;
  title: string;
  detail: string;
  href: string;
  action: string;
}

/**
 * Hari ini — halaman pertama setelah membuka aplikasi.
 *
 * Satu pertanyaan saja: apa yang perlu dikerjakan sekarang? Jawabannya
 * ditulis sebagai halaman buku catatan berisi daftar tugas, dicentang
 * merah begitu selesai. Statistik yang lebih panjang ada di bawahnya.
 */
export default function TodayPage() {
  const progress = useProgress();
  const [prefs] = usePrefs();
  const { level } = useActiveLevel();
  const meta = levelMeta(level);
  const decks = levelDecks(level, progress);

  const today = dayKey();
  const todayActions = progress.activity[today] ?? 0;
  const goal = Math.max(1, prefs.dailyGoal);
  const streak = currentStreak(progress);
  const { level: xpLevel, intoLevel, need } = levelFromXp(progress.xp);
  const quizToday = progress.quizzes.some((quiz) => dayKey(new Date(quiz.date)) === today);

  // Modul berikutnya: modul terlacak dengan progres terendah.
  const tracked = STUDY_SECTIONS.flatMap((section) => section.items)
    .map((entry) => ({ entry, status: moduleStatus(entry.id, level, progress, decks) }))
    .filter((row) => row.status.pct !== null && row.status.pct < 100)
    .sort((a, b) => (a.status.pct ?? 0) - (b.status.pct ?? 0));
  const next = tracked[0];

  // Arahkan ke dek dengan antrean terbanyak.
  const dueDecks = [
    { due: decks.vocab.due, href: levelHref(level, "vocab") },
    { due: decks.kanji.due, href: levelHref(level, "kanji") },
    { due: decks.grammar.due, href: levelHref(level, "grammar") },
    { due: decks.context.due, href: levelHref(level, "ulasan") },
  ].sort((a, b) => b.due - a.due);
  const reviewHref = decks.due > 0 ? dueDecks[0]!.href : levelHref(level, "vocab");

  const tasks: Task[] = [
    {
      key: "ulasan",
      done: decks.due === 0,
      title: decks.due > 0 ? `Ulas ${decks.due} kartu yang jatuh tempo` : "Tidak ada kartu yang jatuh tempo",
      detail:
        decks.due > 0
          ? [
              ["kosakata", decks.vocab.due],
              ["kanji", decks.kanji.due],
              ["tata bahasa", decks.grammar.due],
              ["ulasan konteks", decks.context.due],
            ]
              .filter(([, count]) => Number(count) > 0)
              .map(([label, count]) => `${label} ${count}`)
              .join(", ")
              .replace(/^./, (first) => first.toUpperCase()) + "."
          : "Jadwal ulangan bersih. Kartu yang hampir terlupa akan muncul lagi di sini.",
      href: reviewHref,
      action: decks.due > 0 ? "Mulai ulasan" : "Buka kosakata",
    },
    {
      key: "baru",
      done: todayActions >= goal,
      title: `Capai target harian: ${Math.min(todayActions, goal)} dari ${goal} aksi`,
      detail: next
        ? `Saran: lanjutkan ${next.entry.label} (${next.status.pct}% · ${next.status.progressLabel}).`
        : "Setiap kartu yang dinilai dan soal yang dijawab dihitung sebagai satu aksi.",
      href: next ? navItemHref(level, next.entry) : levelHref(level),
      action: next ? `Buka ${next.entry.label}` : "Buka peta belajar",
    },
    {
      key: "soal",
      done: quizToday,
      title: quizToday ? "Latihan soal hari ini sudah dikerjakan" : "Kerjakan satu set latihan soal",
      detail: "Soal campuran dari semua bab, lengkap dengan pembahasan.",
      href: levelHref(level, "quiz"),
      action: "Latihan soal",
    },
  ];
  const doneCount = tasks.filter((task) => task.done).length;

  const week = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    const key = dayKey(date);
    return { key, label: DAY_LABELS[date.getDay()] ?? "", value: progress.activity[key] ?? 0, isToday: key === today };
  });

  const card = dailyCards(today, 1)[0];
  const glyph = card ? (card.kind === "tata-bahasa" ? "文" : card.glyph) : "";

  return (
    <div className="pb-10">
      {/* ---------- Kepala ---------- */}
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[14px] font-bold text-fg-muted" suppressHydrationWarning>
            {formatToday()} · <span className="text-level">{level}</span> {meta.name}
          </p>
          <h1 className="mt-1 text-[clamp(2rem,4vw,2.75rem)] font-black leading-[1.08] tracking-[-0.035em] text-fg">
            {doneCount === tasks.length ? "Halaman hari ini selesai." : `${tasks.length - doneCount} hal untuk hari ini`}
          </h1>
        </div>
      </header>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_300px]">
        {/* ---------- Halaman tugas (buku bergaris) ---------- */}
        <section aria-label="Tugas hari ini" className="ruled-margin relative overflow-hidden rounded-xl border border-border bg-surface shadow-soft">
          <ol className="relative">
            {tasks.map((task) => (
              <li key={task.key} className="flex flex-col gap-3 border-b border-rule/70 py-4 pl-[4.25rem] pr-4 last:border-b-0 sm:flex-row sm:gap-4 sm:pr-5">
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute left-5 mt-0.5 grid h-6 w-6 place-items-center rounded-[3px] border-2",
                    task.done ? "border-shu text-shu" : "border-border-strong bg-surface",
                  )}
                >
                  {task.done ? (
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5 10 17 19 6.5" />
                    </svg>
                  ) : null}
                </span>
                <div className="min-w-0 flex-1">
                  <p className={cn("text-[16.5px] font-bold leading-snug", task.done ? "text-fg-muted" : "text-fg")}>
                    <span className="sr-only">{task.done ? "Selesai: " : "Belum: "}</span>
                    {task.title}
                  </p>
                  <p className="mt-0.5 text-[13.5px] leading-snug text-fg-muted">{task.detail}</p>
                </div>
                <Link
                  href={task.href}
                  className={cn(
                    "inline-flex h-10 shrink-0 items-center self-start rounded-lg px-3.5 text-[13px] font-bold transition-colors sm:h-9 sm:self-center",
                    task.done
                      ? "-ml-3.5 text-fg-muted hover:bg-surface-muted hover:text-fg sm:ml-0"
                      : "bg-accent text-accent-contrast hover:bg-accent-strong",
                  )}
                >
                  {task.action}
                </Link>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- Kartu stempel ---------- */}
        <aside aria-label="Kartu stempel minggu ini" className="rounded-xl border border-border bg-surface p-5 shadow-soft">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-h3 font-bold text-fg">Kartu stempel</h2>
            <span className="tnum text-[13px] font-bold text-coral-strong">{streak} hari beruntun</span>
          </div>
          <p className="mt-0.5 text-[12.5px] text-fg-muted">Satu stempel untuk setiap hari kamu belajar.</p>
          <ol className="mt-4 grid grid-cols-7 gap-1.5">
            {week.map((day) => (
              <li key={day.key} className="flex flex-col items-center gap-1">
                <span
                  className={cn(
                    "grid aspect-square w-full place-items-center rounded-full border",
                    day.value > 0 ? "border-transparent" : "border-dashed border-border-strong",
                    day.isToday && day.value === 0 && "border-solid border-level",
                  )}
                  title={`${day.value} aksi`}
                >
                  {day.value > 0 ? (
                    <span lang="ja" aria-label={`${day.label}: ${day.value} aksi`} className="hanko h-full w-full rounded-full text-[13px]">
                      済
                    </span>
                  ) : (
                    <span className="sr-only">{day.label}: belum belajar</span>
                  )}
                </span>
                <span className={cn("text-[11.5px] font-bold", day.isToday ? "text-level" : "text-fg-subtle")}>{day.label}</span>
              </li>
            ))}
          </ol>
          <dl className="mt-5 space-y-2.5 border-t border-border pt-4 text-[13px]">
            <div className="flex justify-between gap-2">
              <dt className="text-fg-muted">Aksi hari ini</dt>
              <dd className="tnum font-bold text-fg">
                {todayActions} / {goal}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-fg-muted">Level XP</dt>
              <dd className="tnum font-bold text-fg">
                {xpLevel} · {intoLevel}/{need}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-fg-muted">Total XP</dt>
              <dd className="tnum font-bold text-fg">{progress.xp.toLocaleString("id-ID")}</dd>
            </div>
          </dl>
        </aside>
      </div>

      {/* ---------- Kartu hari ini + riwayat ---------- */}
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        {card ? (
          <section aria-labelledby="kartu-hari-ini" className="rounded-xl border border-border bg-surface p-5 shadow-soft">
            <div className="flex items-baseline justify-between gap-2">
              <h2 id="kartu-hari-ini" className="text-h3 font-bold text-fg">
                Kartu hari ini
              </h2>
              <span className="text-[12.5px] text-fg-subtle">{card.moduleLabel} · berganti tiap hari</span>
            </div>
            <div className="mt-4 flex items-start gap-5">
              <span
                lang="ja"
                className={cn(
                  "genko jp-serif h-28 min-w-[7rem] shrink-0 whitespace-nowrap rounded-[3px] px-3 font-bold leading-none text-fg",
                  glyph.length <= 1 ? "text-[68px]" : glyph.length === 2 ? "text-[44px]" : "text-[30px]",
                )}
              >
                {glyph}
              </span>
              <div className="min-w-0 pt-1">
                <p className="text-h2 font-black leading-tight text-fg">{card.title}</p>
                <p lang="ja" className="mt-1 text-[14px] text-fg-muted">
                  {card.reading}
                  {card.romaji ? <span lang="id"> · {card.romaji}</span> : null}
                </p>
                <p className="mt-1 text-[12.5px] text-fg-subtle">{card.meta}</p>
              </div>
            </div>
            <p className="mt-4 border-l-2 border-highlight pl-3 text-[13.5px] leading-relaxed text-fg-muted">{card.note}</p>
            <Link href={card.href} className="mt-4 inline-flex text-[13.5px] font-bold text-accent hover:underline">
              Buka di {card.moduleLabel}
            </Link>
          </section>
        ) : null}

        <section aria-labelledby="riwayat" className="rounded-xl border border-border bg-surface p-5 shadow-soft">
          <div className="flex items-baseline justify-between gap-2">
            <h2 id="riwayat" className="text-h3 font-bold text-fg">
              Nilai latihan terakhir
            </h2>
            <Link href={levelHref(level, "quiz")} className="text-[13px] font-bold text-accent hover:underline">
              Latihan lagi
            </Link>
          </div>
          {progress.quizzes.length === 0 ? (
            <div className="mt-6 text-center">
              <p className="text-[14.5px] font-bold text-fg">Belum ada nilai</p>
              <p className="mx-auto mt-1 max-w-[36ch] text-[13px] text-fg-muted">
                Kerjakan satu set latihan campuran untuk melihat posisi awalmu.
              </p>
            </div>
          ) : (
            <ul className="mt-3 divide-y divide-border">
              {progress.quizzes.slice(0, 5).map((quiz) => {
                const score = quiz.total > 0 ? Math.round((quiz.correct / quiz.total) * 100) : 0;
                return (
                  <li key={quiz.id} className="flex items-center justify-between gap-3 py-2.5">
                    <div className="min-w-0">
                      <p className="truncate text-[14px] font-bold text-fg">{quiz.label}</p>
                      <p className="text-[12px] text-fg-subtle">
                        {new Date(quiz.date).toLocaleDateString("id-ID", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                        {" · "}
                        {quiz.correct}/{quiz.total} benar
                      </p>
                    </div>
                    {/* Nilai ditulis seperti koreksi guru: angka merah pensil. */}
                    <span
                      className={cn(
                        "tnum shrink-0 text-[22px] font-black leading-none tracking-tight",
                        score >= 70 ? "text-shu" : score >= 40 ? "text-warning" : "text-fg-subtle",
                      )}
                    >
                      {score}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>

      <p className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-[12.5px] text-fg-subtle">
        <span>Progres disimpan di browser ini, tanpa akun.</span>
        <button
          type="button"
          className="underline underline-offset-2 hover:text-fg"
          onClick={() => {
            if (window.confirm("Hapus semua progres belajar di browser ini? Tindakan ini tidak bisa dibatalkan.")) resetProgress();
          }}
        >
          Hapus progres
        </button>
      </p>
    </div>
  );
}
