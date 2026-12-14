import { cn } from "@manabi/ui";

/**
 * Nilai seperti koreksi guru di buku latihan Jepang.
 *
 * Angka ditulis dengan merah pensil (朱). Nilai ≥80% mendapat 花丸 hanamaru
 * (spiral dengan cincin kelopak), nilai ≥60% lingkaran biasa (丸). Garisnya
 * digambar sekali saat hasil muncul — gerak yang menjawab selesainya latihan.
 */

const W = 240;
const H = 150;
const CX = W / 2;
const CY = H / 2;

function pt(x: number, y: number): string {
  return `${x.toFixed(1)} ${y.toFixed(1)}`;
}

/** Spiral elips: mulai di atas, berputar `turns` kali sambil melebar. */
function spiral(turns: number, rx0: number, ry0: number, rx1: number, ry1: number): string {
  const steps = Math.round(64 * turns);
  const parts: string[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const a = -Math.PI / 2 - 0.35 + t * turns * Math.PI * 2;
    const rx = rx0 + (rx1 - rx0) * t;
    const ry = ry0 + (ry1 - ry0) * t;
    parts.push(`${i === 0 ? "M" : "L"}${pt(CX + Math.cos(a) * rx, CY + Math.sin(a) * ry)}`);
  }
  return parts.join(" ");
}

/** Cincin kelopak: busur-busur kecil yang menonjol keluar di sekeliling elips. */
function petals(count: number, rx: number, ry: number, bulge: number): string {
  const parts: string[] = [];
  for (let i = 0; i <= count; i += 1) {
    const a = -Math.PI / 2 + (i / count) * Math.PI * 2;
    const p = pt(CX + Math.cos(a) * rx, CY + Math.sin(a) * ry);
    if (i === 0) {
      parts.push(`M${p}`);
      continue;
    }
    const mid = a - Math.PI / count;
    const c = pt(CX + Math.cos(mid) * rx * bulge, CY + Math.sin(mid) * ry * bulge);
    parts.push(`Q${c} ${p}`);
  }
  return parts.join(" ");
}

const MARU = spiral(1.08, 92, 56, 100, 62);
const HANAMARU_SPIRAL = spiral(1.5, 76, 46, 92, 56);
const HANAMARU_PETALS = petals(11, 102, 64, 1.18);

export function ScoreMark({
  value,
  max,
  percent,
  className,
}: {
  /** Angka utama, mis. jumlah benar atau skor ujian. */
  value: string | number;
  /** Penyebut, mis. jumlah soal. Kosongkan untuk tampilan persen. */
  max?: string | number;
  /** Persentase 0–100 untuk menentukan tanda. */
  percent: number;
  className?: string;
}) {
  const mark = percent >= 80 ? "hanamaru" : percent >= 60 ? "maru" : null;
  const label =
    mark === "hanamaru" ? "Hanamaru: sangat baik" : mark === "maru" ? "Lingkaran: baik" : undefined;
  const spoken = `${value}${max !== undefined ? ` dari ${max}` : ""}${label ? `. ${label}` : ""}`;

  return (
    <div
      role="img"
      aria-label={spoken}
      className={cn("relative mx-auto inline-grid min-w-[240px] place-items-center px-14 py-11", className)}
    >
      {mark ? (
        <svg
          viewBox={`0 0 ${W} ${H}`}
          aria-hidden="true"
          className="score-mark pointer-events-none absolute inset-0 h-full w-full overflow-visible text-shu"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          preserveAspectRatio="none"
        >
          {mark === "hanamaru" ? (
            <>
              <path pathLength={1} d={HANAMARU_SPIRAL} />
              <path pathLength={1} className="score-mark-late" d={HANAMARU_PETALS} />
            </>
          ) : (
            <path pathLength={1} d={MARU} />
          )}
        </svg>
      ) : null}
      <p aria-hidden="true" className="tnum relative flex items-baseline justify-center gap-2 leading-none">
        <span className="text-[clamp(2.75rem,7vw,4rem)] font-black tracking-[-0.04em] text-shu">{value}</span>
        {max !== undefined ? <span className="text-h2 font-bold text-fg-muted">/ {max}</span> : null}
      </p>
    </div>
  );
}
