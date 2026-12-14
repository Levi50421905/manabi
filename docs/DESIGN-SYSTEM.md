# Manabi Design System — 「ノート」Buku Catatan

Dokumen ini adalah **kontrak** untuk semua orang (manusia maupun agen) yang menulis UI di
repo ini. Kalau butuh sesuatu yang belum ada, tambahkan ke `packages/ui` atau ke lapisan
komponen di `apps/web/app/globals.css` — **jangan** membuat varian lokal di dalam halaman.

Menggantikan arah 「なかま」Nakama (krem + matcha + maskot) sejak rombak desain 3.0.

---

## 1. Konsep

Manabi adalah **buku catatan belajar** milik pembelajar: buku tulis sekolah Jepang yang rapi.
Kertas putih bergaris biru, tinta biru-hitam, cap merah guru, dan stabilo untuk sorotan.

Tiga prinsip:

1. **Glyph Jepang adalah ilustrasinya.** Tidak ada maskot atau gambar dekoratif. Huruf Jepang
   besar ber-Mincho di dalam kotak genkō (原稿用紙) adalah elemen paling berani di setiap layar.
2. **Kertas, bukan kartu.** Garis tepi tipis dan garis bawah seperti kertas bertumpuk, sudut
   kecil dan tegas. Bayangan sungguhan hanya untuk elemen yang mengambang.
3. **Merah berarti tanda.** Merah pensil koreksi (朱) hanya untuk tanda: stempel, centang
   selesai, streak, nilai, dan kesalahan. Bukan untuk dekorasi.

---

## 2. Tipografi

| Peran | Kelas | Font | Pemakaian |
|---|---|---|---|
| UI & Latin | `font-sans` (default) | M PLUS 2 | semua teks Indonesia, judul, angka |
| Jepang UI | `font-jp` / `.jp` | M PLUS 2 | teks Jepang kecil–sedang, kalimat contoh |
| Jepang pajangan | `.jp-serif` / `font-mincho` | Zen Old Mincho | glyph besar, kotak genkō, label Jepang pendamping |

M PLUS 2 dirancang dengan huruf Latin dan Jepang yang serasi, jadi satu keluarga cukup untuk
UI. Mincho dipakai sebagai kontras yang jelas: seperti huruf cetak buku pelajaran.

- `font-black` = 800, `font-extrabold` = 700 (dipetakan ulang di `tailwind.config.ts`).
- Judul: `font-black`, tracking rapat (`-0.025em` s.d. `-0.035em`).
- **Tidak ada label kapital renggang.** `.label-micro` sekarang huruf biasa, 12.5px, tebal.
- Teks minimal 12px. Teks Jepang panjang minimal 15px. Glyph flashcard minimal 40px.
- Lebar baca paragraf maksimal ±60ch.

---

## 3. Warna

Semua warna lewat token (CSS variable RGB → Tailwind). Nama token lama tetap dipakai supaya
halaman lama ikut berganti tanpa disunting; alias bernama tersedia untuk kode baru.

| Token | Terang (kertas) | Gelap (papan tulis 黒板) | Peran |
|---|---|---|---|
| `paper` | `#F3F5F8` | `#16201C` | latar halaman |
| `surface` | `#FFFFFF` | `#1D2924` | lembar kertas |
| `border` / `rule` | `#D8E0EC` / `#CDDAEE` | `#32443C` | garis tepi / garis buku |
| `fg` | `#18213A` tinta biru-hitam | `#ECF1EA` kapur | teks utama |
| `accent` (`ai`) | `#2D4FA3` 藍 indigo | `#A8C0F6` kapur biru | aksi utama, tautan, aktif |
| `coral` (`shu`) | `#CE3F2E` 朱 merah pensil | `#F4A08F` kapur merah | stempel, tanda, streak, salah |
| `highlight` | `#FFE45C` stabilo | `#F0D77A` kapur kuning | sorotan (`.marker`), seleksi teks |
| `success` | `#1E704C` | `#9FD8B4` | benar / selesai |

**Warna per level** (`--level*`, dipasang shell lewat `.level-n5` dst.): N5 indigo, N4 hijau
tinta, N3 ungu, N2 cokelat sepia, N1 merah tua. Komponen memakai `text-level`, `bg-level`,
`bg-level-soft` dan otomatis benar di semua level.

---

## 4. Bentuk & ruang

- **Radius** (dipetakan ulang): `rounded-md` 5px, `rounded-lg` 6px (tombol, input),
  `rounded-xl` 8px (lembar/kartu), `rounded-2xl` 10px, `rounded-3xl` 12px (panel besar).
  `rounded-full` hanya untuk chip filter, stempel kalender, dan bar progres.
- **Bayangan:** `shadow-soft` = garis bawah 1px (kertas bertumpuk). `shadow-lifted` untuk
  kartu contoh yang mengambang. `shadow-overlay` untuk sheet & dialog.
- **Pola buku** (kelas komponen di `globals.css`):
  - `.genko` — kotak genkō dengan garis bantu silang di tengah, untuk glyph.
  - `.ruled` — halaman bergaris + garis margin merah (hero beranda).
  - `.ruled-margin` — hanya garis margin, untuk daftar yang tinggi barisnya tidak seragam.
  - `.hanko` — stempel merah dengan glyph Mincho putih (logo, kartu stempel, langkah).
  - `.marker` — sorotan stabilo di bawah teks. Hemat: paling banyak satu per layar.
- Spasi skala 4px. Kontainer konten `max-w-[1180px]`.

---

## 5. Struktur menu & shell

Satu sumber: `NAV_SECTIONS` di `packages/content/src/curriculum.ts`.

```
Hari ini        /dashboard        apa yang dikerjakan sekarang (global)
Peta belajar    /[level]          daftar isi level, progres per modul
── Aksara 文字 ──────── Bab 1
   Kana & Menulis, Kanji & Bacaan
── Bahasa 言葉 ──────── Bab 2
   Kosakata, Tata Bahasa, Partikel, Konteks & Etiket
── Keterampilan 技能 ── Bab 3
   Mendengar, Membaca
── Latihan 練習 ──
   Ulasan Konteks, Latihan Soal, Simulasi Ujian
Referensi (bukan menu belajar)
   Kamus → kolom cari di bilah atas · Pengaturan & Tentang → kaki rail / ikon roda gigi
```

Kelompok materi ditandai `study: true` dan diekspor sebagai `STUDY_SECTIONS`; urutannya adalah
urutan belajar yang sungguhan, jadi boleh diberi nomor "Bab 1–3". Menambah modul = menambah
satu `NavItem` ke kelompok yang tepat.

### Desktop ≥1024px

```
┌──────────────┬───────────────────────────────────────────────────┐
│ [学] Manabi   │ N5 / Kosakata      [ Cari kata, kanji… ] 連 3  ☾  │
│ N5 N4 N3 …   ├───────────────────────────────────────────────────┤
│ 今 Hari ini   │                                                   │
│ 地 Peta       │   konten, max-w 1180px                            │
│ Aksara 文字   │                                                   │
│  あ …         │                                                   │
│ …            │                                                   │
│ Target ▓▓░   │                                                   │
│ Pengaturan · Tentang                                             │
└──────────────┴───────────────────────────────────────────────────┘
```

Rail = indeks buku. Item aktif: `bg-level-soft text-level` + garis kiri 3px + glyph terisi.

### Mobile <1024px

- Bilah atas: stempel (→ beranda), chip level (→ sheet level), streak, roda gigi (→ pengaturan).
- Navigasi bawah 4 tab: **Hari ini · Belajar** (peta level) **· Latihan** (sheet 3 latihan)
  **· Kamus**. Target sentuh ≥44px, `pb-[env(safe-area-inset-bottom)]`.
- Sheet: `role="dialog"`, `aria-modal`, tutup dengan Esc dan klik latar.

---

## 6. Anatomi halaman

```
<PageHeader eyebrow={…} title="Kosakata" japanese="語彙" description="…" actions={…} />
<Toolbar>filter, pencarian, mode</Toolbar>   ← opsional
<Section>…</Section>
```

Halaman kunci yang menetapkan pola:

- **Hari ini** — daftar tugas di atas lembar bermargin merah; tugas selesai dicentang merah.
  Kartu stempel 7 hari (済) menggantikan grafik batang streak.
- **Peta belajar** — daftar isi: angka level besar, bab bernomor, baris modul dengan glyph
  genkō, ukuran materi, dan progres.
- **Beranda** — halaman buku bergaris, contoh kartu kanji 学, daftar isi bertitik penuntun.

Setiap daftar wajib punya keadaan memuat, kosong, dan tidak ada hasil (`EmptyState`).

---

## 7. Aturan mobile-first

1. Tulis kelas untuk mobile dulu, lalu `sm:` / `md:` / `lg:`.
2. `overflow-x-auto` hanya untuk chip filter, bukan struktur utama.
3. Baris dengan tombol di kanan menjadi tumpuk di bawah `sm`.
4. Uji di 375×812 dan 360×800, terang dan gelap.

---

## 8. Gerak

- Satu gerak saat pindah halaman: fade 160ms. Tidak ada efek naik-bertahap per seksi.
- Gerak yang menjawab aksi (buka sheet, isi bar progres, centang) boleh, 150–220ms,
  easing `cubic-bezier(0.22, 1, 0.36, 1)`.
- Tidak ada animasi tak berujung kecuali indikator memuat.
- Semua wajib menghormati `prefers-reduced-motion` (sudah global di `globals.css`).

---

## 9. Aksesibilitas

- Kontras teks minimal **4.5:1**; `text-fg-subtle` hanya untuk teks non-esensial.
- Semua elemen interaktif punya `:focus-visible` ring (`ring-2 ring-accent ring-offset-2`).
- `aria-current="page"` pada nav aktif; `aria-live="polite"` untuk hasil kuis.
- Glyph kanji sebagai ikon selalu berpasangan dengan label teks atau `aria-label`.
- Bahasa: `lang="ja"` untuk teks Jepang, `lang="id"` (root) untuk sisanya.

---

## 10. Komponen yang tersedia (`@manabi/ui`)

| Komponen | Gunanya |
|---|---|
| `Button` | 5 varian × 3 ukuran, dukungan ikon |
| `IconButton` | tombol persegi untuk ikon saja (wajib `aria-label`) |
| `Card`, `CardHeader`, `CardTitle`, `CardBody`, `CardFooter` | permukaan dasar |
| `Badge` | pil status, termasuk `tone="level"` yang ikut level aktif |
| `Pill` | chip filter yang bisa ditekan |
| `ProgressBar` | progres linear |
| `ProgressRing` | progres melingkar untuk statistik |
| `SegmentedControl` | pilihan mode 2–4 opsi |
| `PageHeader` | judul halaman standar |
| `Section` | judul seksi + deskripsi + aksi kanan |
| `StatTile` | angka besar + label + catatan |
| `Toolbar` | baris filter/aksi, sticky opsional |
| `EmptyState` | keadaan kosong |
| `Callout` | catatan/informasi (`tone`: info, warning, success) |
| `ListRow` | baris daftar standar (glyph, judul, subjudul, aksi) |
| `Skeleton` | placeholder memuat |
| `Pagination` | navigasi halaman daftar |
| `LevelBadge` | badge level (membaca metadata level) |

Kalau ragu, lihat halaman `/[level]` (hub) sebagai referensi pemakaian.
