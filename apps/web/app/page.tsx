import type { Metadata } from "next";
import Link from "next/link";
import {
  LEVEL_META,
  LEVEL_ORDER,
  STUDY_SECTIONS,
  availableLevels,
  contentCountByLevel,
  kana,
} from "@manabi/content";
import { cn } from "@manabi/ui";
import { BrandMark, Wordmark } from "@/components/brand-mark";
import { ThemeToggle } from "@/components/theme-toggle";

export const metadata: Metadata = {
  title: "Manabi — Belajar bahasa Jepang terstruktur",
  description:
    "Manabi (学び) adalah buku catatan belajar bahasa Jepang untuk persiapan JLPT N5–N1: kana, kanji, kosakata dengan ulangan berjadwal, tata bahasa, partikel, mendengar, membaca, dan latihan soal. Tanpa akun, progres tersimpan di browser.",
};

const STEPS = [
  {
    title: "Kenali",
    body: "Buka satu bab di peta belajar: huruf, kata, atau pola. Setiap contoh bisa diputar suaranya.",
  },
  {
    title: "Ulang tepat sebelum lupa",
    body: "Kartu yang sudah kamu lihat punya jadwal sendiri. Halaman Hari ini mengingatkan mana yang jatuh tempo.",
  },
  {
    title: "Uji dirimu",
    body: "Latihan soal dan simulasi ujian memakai Bank Soal yang sama, lengkap dengan pembahasan.",
  },
];

const PERSONAS = [
  { title: "Pemula total", body: "Belum kenal hiragana? Mulai dari Bab 1, Aksara." },
  { title: "Peserta JLPT", body: "Silabus per level, simulasi N5, dan JFT-Basic." },
  { title: "Belajar sendiri", body: "Jadwal ulangan otomatis dan daftar tugas harian." },
  { title: "Penggemar budaya Jepang", body: "Dialog, bacaan, dan etiket berbicara yang nyata." },
];

function fmt(value: number): string {
  return new Intl.NumberFormat("id-ID").format(value);
}

export default function HomePage() {
  const counts = contentCountByLevel("N5");

  const contents: Record<string, string> = {
    kana: `${kana.length} huruf`,
    kanji: `${counts.kanji} kanji`,
    kosakata: `${fmt(counts.vocab)} kata`,
    "tata-bahasa": `${counts.grammar} pola`,
    partikel: `${counts.particles} partikel`,
    konteks: "keigo 3 lapis",
    mendengar: `${counts.listening} dialog`,
    membaca: `${counts.reading} bacaan`,
  };

  return (
    <div className="min-h-screen bg-paper text-fg">
      {/* ---------- Kepala ---------- */}
      <header className="sticky top-0 z-40 border-b border-border bg-paper/90 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-[1160px] items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/" aria-label="Manabi" className="rounded-md">
            <Wordmark />
          </Link>
          <nav aria-label="Bagian halaman" className="hidden items-center gap-6 text-[14px] font-bold text-fg-muted md:flex">
            <a href="#isi" className="hover:text-fg">
              Isi materi
            </a>
            <a href="#cara" className="hover:text-fg">
              Cara belajar
            </a>
            <a href="#level" className="hover:text-fg">
              Level
            </a>
            <Link href="/about" className="hover:text-fg">
              Metodologi
            </Link>
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle compact />
            <Link
              href="/dashboard"
              className="inline-flex h-9 items-center rounded-lg bg-accent px-3.5 text-[13.5px] font-bold text-accent-contrast hover:bg-accent-strong"
            >
              Buka Hari ini
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* ---------- Hero: halaman buku bergaris ---------- */}
        <section className="ruled border-b border-border bg-surface">
          <div className="mx-auto grid w-full max-w-[1160px] gap-12 px-4 pb-16 pl-[4.5rem] pt-14 sm:px-6 sm:pl-[5rem] md:grid-cols-[1.25fr_0.75fr] md:items-center md:pb-20 md:pt-20">
            <div>
              <p className="text-[15px] font-bold text-shu">JLPT N5 lengkap · N4–N1 menyusul</p>
              <h1 className="mt-4 text-display font-black text-fg">
                Belajar bahasa Jepang, satu halaman setiap hari.
              </h1>
              <p className="mt-6 max-w-[54ch] text-[17px] leading-[1.75] text-fg-muted">
                Manabi menyusun huruf, kata, pola kalimat, dan latihan seperti buku catatan yang
                rapi. Yang sudah kamu pelajari diulang otomatis, jadi tidak mudah hilang.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/n5"
                  className="inline-flex h-12 items-center rounded-lg bg-accent px-5 text-[15px] font-bold text-accent-contrast hover:bg-accent-strong"
                >
                  Mulai dari N5
                </Link>
                <Link
                  href="/n5/kana"
                  className="inline-flex h-12 items-center rounded-lg border border-border-strong bg-surface px-5 text-[15px] font-bold text-fg hover:bg-surface-muted"
                >
                  Belajar hiragana dulu
                </Link>
              </div>
              <p className="mt-5 text-[13px] text-fg-subtle">Tanpa akun dan tanpa iklan. Progres disimpan di browsermu.</p>
            </div>

            {/* Contoh isi: satu kanji N5 seperti di buku latihan. */}
            <figure className="mx-auto w-full max-w-[340px]" aria-label="Contoh kartu kanji 学">
              <div className="relative rounded-xl border border-border bg-surface p-5 shadow-lifted">
                <span lang="ja" className="genko jp-serif aspect-square w-full rounded-[3px] text-[10rem] font-bold leading-none text-fg">
                  学
                </span>
                <BrandMark size={44} className="absolute -right-3 -top-3 rotate-6" />
                <figcaption className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-[14px]">
                  <span className="text-fg-subtle">Arti</span>
                  <span className="font-bold text-fg">belajar, ilmu</span>
                  <span className="text-fg-subtle">Kun</span>
                  <span lang="ja" className="font-bold text-fg">
                    まな・ぶ
                  </span>
                  <span className="text-fg-subtle">On</span>
                  <span lang="ja" className="font-bold text-fg">
                    ガク
                  </span>
                  <span className="text-fg-subtle">Contoh</span>
                  <span lang="ja" className="font-bold text-fg">
                    学生 <span className="font-medium text-fg-muted" lang="id">pelajar</span>
                  </span>
                </figcaption>
              </div>
            </figure>
          </div>
        </section>

        {/* ---------- Isi materi: daftar isi dengan titik penuntun ---------- */}
        <section id="isi" className="scroll-mt-20 border-b border-border">
          <div className="mx-auto grid w-full max-w-[1160px] gap-10 px-4 py-16 sm:px-6 md:grid-cols-[0.8fr_1.2fr]">
            <div>
              <h2 className="text-[clamp(1.75rem,3vw,2.4rem)] font-black leading-[1.1] tracking-[-0.03em] text-fg">
                Isi buku N5
              </h2>
              <p className="mt-3 max-w-[40ch] text-[15px] leading-relaxed text-fg-muted">
                Tiga bab yang mengikuti urutan belajar: kenali hurufnya, pahami bahasanya, lalu
                pakai pada dialog dan bacaan utuh.
              </p>
            </div>
            <div className="space-y-7">
              {STUDY_SECTIONS.map((section, index) => (
                <div key={section.id}>
                  <h3 className="flex items-baseline gap-2.5 border-b-2 border-fg pb-1.5">
                    <span className="tnum text-[13px] font-bold text-shu">Bab {index + 1}</span>
                    <span className="text-[18px] font-black text-fg">{section.label}</span>
                    <span lang="ja" className="jp-serif text-[14px] font-bold text-fg-subtle">
                      {section.japanese}
                    </span>
                  </h3>
                  <ul className="mt-1">
                    {section.items.map((entry) => (
                      <li key={entry.id}>
                        <Link href={`/n5/${entry.path}`} className="group flex items-baseline gap-2 py-2 text-[15px]">
                          <span lang="ja" aria-hidden="true" className="jp-serif w-6 text-center font-bold text-fg-subtle group-hover:text-level">
                            {entry.glyph}
                          </span>
                          <span className="font-bold text-fg group-hover:text-level">{entry.label}</span>
                          <span aria-hidden="true" className="mx-1 flex-1 translate-y-[-3px] border-b-2 border-dotted border-border-strong" />
                          <span className="tnum font-medium text-fg-muted">{contents[entry.id]}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Cara belajar (urutan nyata) ---------- */}
        <section id="cara" className="scroll-mt-20 border-b border-border bg-surface">
          <div className="mx-auto w-full max-w-[1160px] px-4 py-16 sm:px-6">
            <h2 className="text-[clamp(1.75rem,3vw,2.4rem)] font-black leading-[1.1] tracking-[-0.03em] text-fg">
              Setiap hari, tiga langkah
            </h2>
            <ol className="mt-8 grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3">
              {STEPS.map((step, index) => (
                <li key={step.title} className="bg-surface p-6">
                  <span className="hanko h-9 w-9 text-[17px]" aria-hidden="true">
                    {["一", "二", "三"][index]}
                  </span>
                  <h3 className="mt-4 text-[18px] font-black text-fg">
                    <span className="sr-only">Langkah {index + 1}: </span>
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-fg-muted">{step.body}</p>
                </li>
              ))}
            </ol>

            <div className="mt-12 grid gap-8 md:grid-cols-[0.8fr_1.2fr]">
              <h3 className="text-[20px] font-black text-fg">Untuk siapa</h3>
              <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {PERSONAS.map((persona) => (
                  <div key={persona.title} className="border-t border-border pt-3">
                    <dt className="text-[15px] font-bold text-fg">{persona.title}</dt>
                    <dd className="mt-1 text-[14px] leading-relaxed text-fg-muted">{persona.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* ---------- Level ---------- */}
        <section id="level" className="scroll-mt-20 border-b border-border">
          <div className="mx-auto w-full max-w-[1160px] px-4 py-16 sm:px-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-[clamp(1.75rem,3vw,2.4rem)] font-black leading-[1.1] tracking-[-0.03em] text-fg">
                Lima buku, satu jalur
              </h2>
              <p className="max-w-[46ch] text-[14.5px] leading-relaxed text-fg-muted">
                Setiap level JLPT punya warna tinta sendiri. Begitu materinya siap, strukturnya sama
                persis dengan N5.
              </p>
            </div>
            <ol className="mt-8 grid gap-3 sm:grid-cols-5">
              {LEVEL_ORDER.map((level) => {
                const meta = LEVEL_META[level];
                const ready = availableLevels.includes(level);
                return (
                  <li key={level} className={cn(`level-${level.toLowerCase()}`)}>
                    <Link
                      href={ready ? `/${level.toLowerCase()}` : "#level"}
                      aria-disabled={!ready}
                      className={cn(
                        "flex h-full flex-col rounded-xl border p-4 transition-colors",
                        ready
                          ? "border-level/40 bg-surface hover:border-level"
                          : "pointer-events-none border-dashed border-border-strong",
                      )}
                    >
                      <span className={cn("tnum text-[2.5rem] font-black leading-none tracking-[-0.05em]", ready ? "text-level" : "text-fg-subtle")}>
                        {level}
                      </span>
                      <span className="mt-3 text-[15px] font-bold text-fg">
                        {meta.name}{" "}
                        <span lang="ja" className="jp-serif text-[13px] text-fg-subtle">
                          {meta.japanese}
                        </span>
                      </span>
                      <span className="mt-1 flex-1 text-[13px] leading-snug text-fg-muted">{meta.description}</span>
                      <span className={cn("mt-3 text-[12.5px] font-bold", ready ? "text-level" : "text-fg-subtle")}>
                        {ready ? `Tersedia · ${meta.hours}` : "Sedang disusun"}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* ---------- Penutup ---------- */}
        <section className="bg-surface">
          <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-[56ch]">
              <h2 className="text-[clamp(1.5rem,2.6vw,2rem)] font-black leading-tight tracking-[-0.025em] text-fg">
                Halaman pertamamu: 46 huruf hiragana.
              </h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-fg-muted">
                Dibuat dan dikurasi oleh Levi untuk pembelajar Indonesia. Materi ditulis manual;
                kredit data terbuka ada di halaman Tentang.
              </p>
            </div>
            <Link
              href="/n5/kana"
              className="inline-flex h-12 shrink-0 items-center self-start rounded-lg bg-accent px-5 text-[15px] font-bold text-accent-contrast hover:bg-accent-strong md:self-auto"
            >
              Buka tabel kana
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-4 px-4 py-8 text-[13px] sm:px-6 md:flex-row md:items-center md:justify-between">
          <p className="max-w-[60ch] text-fg-subtle">
            Materi mengikuti silabus JLPT. Pelafalan memakai suara bawaan browser.
          </p>
          <nav className="flex flex-wrap gap-x-5 gap-y-2 font-bold text-fg-muted" aria-label="Tautan kaki halaman">
            <Link href="/about" className="hover:text-fg">
              Kredit & lisensi
            </Link>
            <Link href="/dictionary" className="hover:text-fg">
              Kamus
            </Link>
            <Link href="/settings" className="hover:text-fg">
              Pengaturan
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
