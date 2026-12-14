"use client";

import {
  contentCountByLevel,
  grammarByLevel,
  kana,
  kanjiByLevel,
  readingByLevel,
  vocabByLevel,
  type JlptLevel,
} from "@manabi/content";
import { isDue, summarize, type SrsCard } from "@manabi/srs";
import type { ProgressState } from "./store";
import { contextDeckIds } from "./review-deck";

/** Ringkasan satu dek SRS. */
export interface DeckStat {
  total: number;
  /** Pernah diulas minimal sekali. */
  reviewed: number;
  /** Pernah diulas dan sekarang jatuh tempo. */
  due: number;
  /** Belum pernah dilihat. */
  fresh: number;
  mature: number;
  accuracy: number;
}

export function deckStat(ids: string[], cards: Record<string, SrsCard>): DeckStat {
  const list = ids.map((id) => cards[id]).filter((card): card is SrsCard => Boolean(card));
  const summary = summarize(list);
  let due = 0;
  let fresh = 0;
  for (const id of ids) {
    const card = cards[id];
    if (!card) fresh += 1;
    else if (isDue(card)) due += 1;
  }
  return {
    total: ids.length,
    reviewed: list.filter((card) => card.reviews > 0).length,
    due,
    fresh,
    mature: summary.mature,
    accuracy: summary.accuracy,
  };
}

export interface LevelDecks {
  vocab: DeckStat;
  kanji: DeckStat;
  grammar: DeckStat;
  /** Dek Ulasan Konteks (bacaan, partikel, situasi). */
  context: DeckStat;
  /** Total kartu jatuh tempo di semua dek, termasuk Ulasan Konteks. */
  due: number;
  /** Kartu baru di dek kosakata, kanji, dan tata bahasa. */
  fresh: number;
  /** Progres materi inti (kosakata, kanji, tata bahasa). */
  reviewed: number;
  total: number;
}

export function levelDecks(level: JlptLevel, progress: ProgressState): LevelDecks {
  const vocab = deckStat(vocabByLevel(level).map((item) => item.id), progress.cards);
  const kanji = deckStat(kanjiByLevel(level).map((item) => item.id), progress.cards);
  const grammar = deckStat(grammarByLevel(level).map((item) => item.id), progress.cards);
  const context = deckStat(contextDeckIds(level), progress.cards);
  return {
    vocab,
    kanji,
    grammar,
    context,
    due: vocab.due + kanji.due + grammar.due + context.due,
    fresh: vocab.fresh + kanji.fresh + grammar.fresh,
    reviewed: vocab.reviewed + kanji.reviewed + grammar.reviewed,
    total: vocab.total + kanji.total + grammar.total,
  };
}

/** Status satu modul di peta belajar. */
export interface ModuleStatus {
  /** Ringkasan isi, mis. "708 kata". */
  size: string;
  /** Progres 0–100, atau null bila modul tidak dilacak. */
  pct: number | null;
  /** Keterangan progres, mis. "12 dari 708 diulas". */
  progressLabel?: string;
  /** Jumlah kartu jatuh tempo di modul ini. */
  due: number;
}

function pct(value: number, max: number): number {
  return Math.round((value / Math.max(1, max)) * 100);
}

/**
 * Status modul berdasarkan `NavItem.id`. Modul yang tidak menyimpan progres
 * (mis. Partikel, Mendengar) tetap punya `size` supaya peta tetap informatif.
 */
export function moduleStatus(
  id: string,
  level: JlptLevel,
  progress: ProgressState,
  decks: LevelDecks,
): ModuleStatus {
  const counts = contentCountByLevel(level);
  switch (id) {
    case "kana":
      return { size: `${kana.length} huruf`, pct: null, due: 0 };
    case "kanji":
      return {
        size: `${counts.kanji} kanji`,
        pct: pct(decks.kanji.reviewed, decks.kanji.total),
        progressLabel: `${decks.kanji.reviewed} dari ${decks.kanji.total} diulas`,
        due: decks.kanji.due,
      };
    case "kosakata":
      return {
        size: `${counts.vocab} kata`,
        pct: pct(decks.vocab.reviewed, decks.vocab.total),
        progressLabel: `${decks.vocab.reviewed} dari ${decks.vocab.total} diulas`,
        due: decks.vocab.due,
      };
    case "tata-bahasa":
      return {
        size: `${counts.grammar} pola`,
        pct: pct(decks.grammar.reviewed, decks.grammar.total),
        progressLabel: `${decks.grammar.reviewed} dari ${decks.grammar.total} pola`,
        due: decks.grammar.due,
      };
    case "partikel":
      return { size: `${counts.particles} partikel`, pct: null, due: 0 };
    case "konteks":
      return { size: "Tingkat bicara & keigo", pct: null, due: 0 };
    case "mendengar":
      return { size: `${counts.listening} dialog`, pct: null, due: 0 };
    case "membaca": {
      const total = readingByLevel(level).length;
      const read = Math.min(progress.readPassages.length, total);
      return {
        size: `${total} bacaan`,
        pct: pct(read, total),
        progressLabel: `${read} dari ${total} selesai`,
        due: 0,
      };
    }
    default:
      return { size: "", pct: null, due: 0 };
  }
}
