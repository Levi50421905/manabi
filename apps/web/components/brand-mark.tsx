import { cn } from "@manabi/ui";

/**
 * Tanda merek Manabi: stempel hanko 学 bertinta merah pensil (朱).
 * Seperti cap guru di buku catatan — tanda bahwa halaman ini sudah dipelajari.
 */
export function BrandMark({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("hanko relative shrink-0", className)}
      style={{ width: size, height: size }}
    >
      <span lang="ja" className="leading-none" style={{ fontSize: Math.round(size * 0.62) }}>
        学
      </span>
      <span className="pointer-events-none absolute inset-[3px] rounded-[2px] border border-current opacity-40" />
    </span>
  );
}

/** Logo lengkap: stempel + nama. */
export function Wordmark({ size = 30, className }: { size?: number; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <BrandMark size={size} />
      <span className="flex flex-col leading-none">
        <span className="text-[19px] font-black tracking-[-0.03em] text-fg">Manabi</span>
        <span lang="ja" className="jp-serif mt-[3px] text-[11px] font-bold tracking-[0.18em] text-fg-subtle">
          学びのノート
        </span>
      </span>
    </span>
  );
}
