import type { Config } from "tailwindcss";

/**
 * Design system 「ノート」Buku Catatan.
 * Semua warna memakai CSS variable (lihat app/globals.css) supaya tema terang
 * dan gelap berganti tanpa menulis ulang kelas di komponen.
 */
const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "../../packages/ui/src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        /* ---- permukaan ---- */
        paper: "rgb(var(--paper) / <alpha-value>)",
        canvas: "rgb(var(--canvas) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        "surface-muted": "rgb(var(--surface-muted) / <alpha-value>)",
        "surface-inset": "rgb(var(--surface-inset) / <alpha-value>)",
        border: "rgb(var(--border) / <alpha-value>)",
        "border-strong": "rgb(var(--border-strong) / <alpha-value>)",

        /* ---- teks ---- */
        fg: "rgb(var(--fg) / <alpha-value>)",
        "fg-muted": "rgb(var(--fg-muted) / <alpha-value>)",
        "fg-subtle": "rgb(var(--fg-subtle) / <alpha-value>)",

        /* ---- aksen brand ---- */
        accent: "rgb(var(--accent) / <alpha-value>)",
        "accent-strong": "rgb(var(--accent-strong) / <alpha-value>)",
        "accent-soft": "rgb(var(--accent-soft) / <alpha-value>)",
        "accent-contrast": "rgb(var(--accent-contrast) / <alpha-value>)",

        /* ---- aksen sekunder ---- */
        coral: "rgb(var(--coral) / <alpha-value>)",
        "coral-strong": "rgb(var(--coral-strong) / <alpha-value>)",
        "coral-soft": "rgb(var(--coral-soft) / <alpha-value>)",
        sky: "rgb(var(--sky) / <alpha-value>)",
        "sky-soft": "rgb(var(--sky-soft) / <alpha-value>)",
        sun: "rgb(var(--sun) / <alpha-value>)",
        "sun-soft": "rgb(var(--sun-soft) / <alpha-value>)",
        highlight: "rgb(var(--highlight) / <alpha-value>)",
        rule: "rgb(var(--rule) / <alpha-value>)",
        margin: "rgb(var(--margin) / <alpha-value>)",
        /* alias bernama sesuai arah desain */
        ai: "rgb(var(--accent) / <alpha-value>)",
        shu: "rgb(var(--coral) / <alpha-value>)",
        "shu-soft": "rgb(var(--coral-soft) / <alpha-value>)",

        /* ---- level JLPT aktif ---- */
        level: "rgb(var(--level) / <alpha-value>)",
        "level-soft": "rgb(var(--level-soft) / <alpha-value>)",
        "level-contrast": "rgb(var(--level-contrast) / <alpha-value>)",

        /* ---- status ---- */
        danger: "rgb(var(--danger) / <alpha-value>)",
        "danger-soft": "rgb(var(--danger-soft) / <alpha-value>)",
        success: "rgb(var(--success) / <alpha-value>)",
        "success-soft": "rgb(var(--success-soft) / <alpha-value>)",
        warning: "rgb(var(--warning) / <alpha-value>)",
        "warning-soft": "rgb(var(--warning-soft) / <alpha-value>)",

        /* ---- skala lama (kompatibilitas) ---- */
        sakura: {
          50: "#fdf5f8",
          100: "#fbe6ee",
          200: "#f6cbd9",
          300: "#efa7bf",
          400: "#e07f9f",
          500: "#c9638a",
          600: "#b04a6b",
          700: "#8f3a55",
        },
        matcha: {
          50: "#f4f7ec",
          100: "#e7efd7",
          200: "#cfe0b0",
          300: "#b0cb84",
          400: "#8fb25c",
          500: "#6f9142",
          600: "#557230",
        },
        ink: {
          50: "rgb(var(--ink-50) / <alpha-value>)",
          100: "rgb(var(--ink-100) / <alpha-value>)",
          200: "rgb(var(--ink-200) / <alpha-value>)",
          300: "rgb(var(--ink-300) / <alpha-value>)",
          400: "rgb(var(--ink-400) / <alpha-value>)",
          500: "rgb(var(--ink-500) / <alpha-value>)",
          600: "rgb(var(--ink-600) / <alpha-value>)",
          700: "rgb(var(--ink-700) / <alpha-value>)",
          800: "rgb(var(--ink-800) / <alpha-value>)",
          900: "rgb(var(--ink-900) / <alpha-value>)",
        },
      },
      fontFamily: {
        sans: ["var(--font-mplus)", '"M PLUS 2"', '"Hiragino Sans"', '"Yu Gothic"', "system-ui", "Segoe UI", "sans-serif"],
        display: ["var(--font-mplus)", '"M PLUS 2"', '"Hiragino Sans"', '"Yu Gothic"', "system-ui", "sans-serif"],
        jp: ["var(--font-mplus)", '"M PLUS 2"', '"Hiragino Sans"', '"Yu Gothic"', "Meiryo", "sans-serif"],
        "jp-serif": ["var(--font-mincho)", '"Zen Old Mincho"', '"Hiragino Mincho ProN"', '"Yu Mincho"', "serif"],
        mincho: ["var(--font-mincho)", '"Zen Old Mincho"', '"Hiragino Mincho ProN"', '"Yu Mincho"', "serif"],
      },
      /*
       * Bobot huruf: M PLUS 2 di 900 terlalu berat untuk UI padat. Kelas lama
       * `font-black` dan `font-extrabold` dipetakan ke bobot yang lebih tenang.
       */
      fontWeight: {
        extrabold: "700",
        black: "800",
      },
      fontSize: {
        display: ["clamp(2.5rem, 1.7rem + 3.4vw, 4.25rem)", { lineHeight: "1.04", letterSpacing: "-0.035em" }],
        h1: ["2rem", { lineHeight: "2.4rem", letterSpacing: "-0.025em" }],
        h2: ["1.375rem", { lineHeight: "1.8rem", letterSpacing: "-0.015em" }],
        h3: ["1.0625rem", { lineHeight: "1.5rem", letterSpacing: "-0.008em" }],
        body: ["0.9375rem", { lineHeight: "1.65rem" }],
        caption: ["0.8125rem", { lineHeight: "1.15rem" }],
      },
      /*
       * Bentuk buku catatan: sudut kecil dan tegas. Skala lama dipetakan ulang
       * supaya halaman yang memakai rounded-2xl/3xl ikut menjadi lebih tegas.
       */
      borderRadius: {
        sm: "3px",
        DEFAULT: "4px",
        md: "5px",
        lg: "6px",
        xl: "8px",
        "2xl": "10px",
        "3xl": "12px",
        "4xl": "14px",
      },
      /*
       * Kertas tidak berbayang. shadow-soft = garis bawah tipis seperti kertas
       * yang ditumpuk; bayangan sungguhan hanya untuk elemen mengambang.
       */
      boxShadow: {
        soft: "0 1px 0 rgb(var(--border-strong) / 0.55)",
        lifted: "0 1px 0 rgb(var(--border-strong) / 0.6), 0 6px 16px -8px rgb(24 33 58 / 0.18)",
        overlay: "0 24px 60px -18px rgb(10 16 32 / 0.35), 0 2px 8px rgb(10 16 32 / 0.08)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        pop: {
          "0%": { transform: "scale(0.97)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        "sheet-up": {
          from: { transform: "translateY(14px)", opacity: "0" },
          to: { transform: "translateY(0)", opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 320ms cubic-bezier(0.22, 1, 0.36, 1) both",
        pop: "pop 180ms ease-out both",
        "sheet-up": "sheet-up 220ms cubic-bezier(0.22, 1, 0.36, 1) both",
      },
      transitionTimingFunction: {
        emphasized: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
