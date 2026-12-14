import type {
  Audience,
  ContextCard,
  ContextCategory,
  GrammarPoint,
  JlptLevel,
  Kana,
  Kanji,
  KeigoVerb,
  ListeningTrack,
  Particle,
  ParticleComparison,
  ParticleTier,
  ReadingChangeKind,
  ReadingEntry,
  ReadingPassage,
  ReadingRule,
  RegisterScenario,
  Vocab,
} from "./types";
import { hiragana, kana, kanaRowLabels, kanaRows, katakana } from "./data/kana";
import { vocabN5 } from "./data/vocab-n5";
import { vocabN5Batch1 } from "./data/vocab-n5-batch-1";
import { vocabN5Batch2 } from "./data/vocab-n5-batch-2";
import { vocabN5Batch3 } from "./data/vocab-n5-batch-3";
import { vocabN5Batch4 } from "./data/vocab-n5-batch-4";
import { vocabN5Batch5 } from "./data/vocab-n5-batch-5";
import { vocabN5Batch6 } from "./data/vocab-n5-batch-6";
import { kanjiN5 } from "./data/kanji-n5";
import { kanjiN5Extra } from "./data/kanji-n5-extra";
import { grammarN5 } from "./data/grammar-n5";
import { grammarN5Extra } from "./data/grammar-n5-extra";
import { grammarN5Fixes } from "./data/grammar-n5-fixes";
import { listeningN5 } from "./data/listening-n5";
import { listeningN5Extra } from "./data/listening-n5-extra";
import { examListeningN5 } from "./data/listening-n5-exam";
import { sentenceOrderN5 } from "./data/sentence-order-n5";
import { readingN5 } from "./data/reading-n5";
import { readingN5Extra } from "./data/reading-n5-extra";
import {
  particleComparisonsN5,
  particlePitfallsN5,
  particleQuestionsN5,
  particlesN5,
} from "./data/particles-n5";
import { readingEntriesN5, readingRulesN5 } from "./data/reading-changes-n5";
import { contextCardsN5, keigoVerbsN5, registerScenariosN5 } from "./data/context-n5";

export * from "./types";
export {
  LEVEL_META,
  LEVEL_ORDER,
  LEVELS,
  NAV_ITEMS,
  NAV_SECTIONS,
  MATERI_ITEMS,
  STUDY_SECTIONS,
  navSection,
  isJlptLevel,
  levelClassName,
  levelHref,
  levelMeta,
  navItemActive,
  navItemByPath,
  navItemHref,
  navSubHref,
  nextAvailableLevel,
} from "./curriculum";
export type { LevelMeta, NavItem, NavSection, NavSectionId, NavSubItem } from "./curriculum";
export { hiragana, katakana, kana, kanaRows, kanaRowLabels } from "./data/kana";
export { vocabN5 } from "./data/vocab-n5";
export { vocabN5Batch1 } from "./data/vocab-n5-batch-1";
export { vocabN5Batch2 } from "./data/vocab-n5-batch-2";
export { vocabN5Batch3 } from "./data/vocab-n5-batch-3";
export { vocabN5Batch4 } from "./data/vocab-n5-batch-4";
export { vocabN5Batch5 } from "./data/vocab-n5-batch-5";
export { vocabN5Batch6 } from "./data/vocab-n5-batch-6";
export { kanjiN5 } from "./data/kanji-n5";
export { kanjiN5Extra } from "./data/kanji-n5-extra";
export { grammarN5 } from "./data/grammar-n5";
export { grammarN5Extra } from "./data/grammar-n5-extra";
export { grammarN5Fixes } from "./data/grammar-n5-fixes";
export { listeningN5 } from "./data/listening-n5";
export { listeningN5Extra } from "./data/listening-n5-extra";
export { listeningQuestions } from "./data/listening-questions";
export { examListeningN5, EXAM_LISTENING_HINT, EXAM_LISTENING_LABEL } from "./data/listening-n5-exam";
export type {
  ExamListeningItem,
  ExamListeningLine,
  ExamListeningType,
} from "./data/listening-n5-exam";
export type { ListeningQuestion } from "./data/listening-questions";
export { sentenceOrderN5 } from "./data/sentence-order-n5";
export type { SentenceOrderItem } from "./data/sentence-order-n5";
export { readingN5 } from "./data/reading-n5";
export { readingN5Extra } from "./data/reading-n5-extra";
export {
  particleComparisonsN5,
  particlePitfallsN5,
  particleQuestionsN5,
  particlesN5,
} from "./data/particles-n5";
export { readingEntriesN5, readingRulesN5 } from "./data/reading-changes-n5";
export {
  contextCardsN5,
  keigoVerbsN5,
  registerScenariosN5,
} from "./data/context-n5";
export { CONTEXT_ROMAJI, KEIGO_ROMAJI, REGISTER_ROMAJI } from "./data/context-romaji";

/**
 * Kumpulan materi. Saat menambah level baru (N4, N3, …), cukup import
 * datanya di sini dan spread ke array — semua halaman otomatis ikut.
 */

/** Buang entri kembar berdasarkan kunci tertentu (pengaman saat data digabung). */
function dedupeBy<T>(items: T[], keyOf: (item: T) => string): T[] {
  const seen = new Set<string>();
  const result: T[] = [];
  for (const item of items) {
    const key = keyOf(item);
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(item);
  }
  return result;
}

const collectedVocab: Vocab[] = [
  ...vocabN5,
  ...vocabN5Batch1,
  ...vocabN5Batch2,
  ...vocabN5Batch3,
  ...vocabN5Batch4,
  ...vocabN5Batch5,
  ...vocabN5Batch6,
];

/**
 * Kosakata: buang id ganda DAN kata ganda (kanji + kana sama). Batch ditulis
 * terpisah, jadi bisa ada kata yang sama muncul dua kali dengan id berbeda.
 */
const seenVocabIds = new Set<string>();
const seenVocabWords = new Set<string>();
export const vocab: Vocab[] = collectedVocab.filter((item) => {
  const word = `${item.kanji}|${item.kana}`;
  if (seenVocabIds.has(item.id) || seenVocabWords.has(word)) return false;
  seenVocabIds.add(item.id);
  seenVocabWords.add(word);
  return true;
});

export const kanji: Kanji[] = dedupeBy(
  [...kanjiN5, ...kanjiN5Extra],
  (item) => item.character,
);
export const grammar: GrammarPoint[] = dedupeBy(
  [...grammarN5, ...grammarN5Extra, ...grammarN5Fixes],
  (item) => item.id,
);
export const listening: ListeningTrack[] = dedupeBy(
  [...listeningN5, ...listeningN5Extra],
  (item) => item.id,
);
export const reading: ReadingPassage[] = dedupeBy(
  [...readingN5, ...readingN5Extra],
  (item) => item.id,
);

export const levels: JlptLevel[] = ["N5", "N4", "N3", "N2", "N1"];

/**
 * Level yang benar-benar memiliki materi. UI memakai daftar ini agar level
 * kosong tidak bisa dipilih, dan otomatis aktif begitu datanya ditambahkan.
 */
export const availableLevels: JlptLevel[] = levels.filter(
  (level) =>
    vocab.some((item) => item.level === level) ||
    kanji.some((item) => item.level === level) ||
    grammar.some((item) => item.level === level),
);

export function contentCountByLevel(level: JlptLevel): {
  vocab: number;
  kanji: number;
  grammar: number;
  reading: number;
  listening: number;
  particles: number;
} {
  return {
    vocab: vocab.filter((item) => item.level === level).length,
    kanji: kanji.filter((item) => item.level === level).length,
    grammar: grammar.filter((item) => item.level === level).length,
    reading: reading.filter((item) => item.level === level).length,
    listening: listening.filter((item) => item.level === level).length,
    particles: particlesN5.filter((item) => item.level === level).length,
  };
}

export function vocabByLevel(level: JlptLevel): Vocab[] {
  return vocab.filter((item) => item.level === level);
}

export function kanjiByLevel(level: JlptLevel): Kanji[] {
  return kanji.filter((item) => item.level === level);
}

export function grammarByLevel(level: JlptLevel): GrammarPoint[] {
  return grammar.filter((item) => item.level === level);
}

export function listeningByLevel(level: JlptLevel): ListeningTrack[] {
  return listening.filter((item) => item.level === level);
}

export function readingByLevel(level: JlptLevel): ReadingPassage[] {
  return reading.filter((item) => item.level === level);
}

/** Semua partikel untuk satu level, urut dari tingkat paling dasar. */
export function particlesByLevel(level: JlptLevel): Particle[] {
  const order: Record<ParticleTier, number> = { dasar: 0, inti: 1, menengah: 2 };
  return particlesN5
    .filter((item) => item.level === level)
    .sort((a, b) => order[a.tier] - order[b.tier]);
}

export function particleById(id: string): Particle | undefined {
  return particlesN5.find((item) => item.id === id);
}

/** Cari partikel berdasarkan karakternya, mis. "は". */
export function particleByChar(char: string): Particle | undefined {
  return particlesN5.find((item) => item.char === char);
}

/** Pasangan partikel yang relevan untuk level tertentu. */
export function particleComparisonsByLevel(level: JlptLevel): ParticleComparison[] {
  const chars = new Set(particlesByLevel(level).map((item) => item.id));
  return particleComparisonsN5.filter(
    (pair) => chars.has(pair.left.particleId) && chars.has(pair.right.particleId),
  );
}

/* ------------------------------------------------------------------ *
 * Perubahan bacaan kanji
 * ------------------------------------------------------------------ */

/** Aturan bacaan yang membahas kanji tertentu, mis. "何". */
export function readingRulesForKanji(character: string): ReadingRule[] {
  return readingRulesN5.filter((rule) => rule.kanji === character);
}

/** Kata-kata yang memuat kanji tertentu beserta cara bacanya. */
export function readingEntriesForKanji(character: string): ReadingEntry[] {
  return readingEntriesN5.filter((entry) => entry.kanji.includes(character));
}

/** Kata-kata dengan jenis perubahan bacaan tertentu. */
export function readingEntriesByKind(kind: ReadingChangeKind): ReadingEntry[] {
  return readingEntriesN5.filter((entry) => entry.kind === kind);
}

/** Aturan bacaan yang tersedia untuk sebuah level (saat ini hanya N5). */
export function readingRulesByLevel(level: JlptLevel): ReadingRule[] {
  if (level !== "N5") return [];
  return readingRulesN5;
}

export function readingEntriesByLevel(level: JlptLevel): ReadingEntry[] {
  if (level !== "N5") return [];
  return readingEntriesN5;
}

/* ------------------------------------------------------------------ *
 * Konteks & etiket
 * ------------------------------------------------------------------ */

export function registerScenariosByLevel(level: JlptLevel): RegisterScenario[] {
  if (level !== "N5") return [];
  return registerScenariosN5;
}

export function keigoVerbsByLevel(level: JlptLevel): KeigoVerb[] {
  if (level !== "N5") return [];
  return keigoVerbsN5;
}

export function contextCardsByLevel(level: JlptLevel): ContextCard[] {
  if (level !== "N5") return [];
  return contextCardsN5;
}

export function contextCardsByCategory(
  level: JlptLevel,
  category: ContextCategory,
): ContextCard[] {
  return contextCardsByLevel(level).filter((card) => card.category === category);
}

/** Label singkat untuk tingkat lawan bicara, dipakai tabel register. */
export const AUDIENCE_LABEL: Record<Audience, string> = {
  akrab: "Akrab / keluarga",
  teman: "Teman",
  atasan: "Atasan / klien",
  asing: "Orang asing / baru dikenal",
};

export interface SearchHit {
  kind: "kosakata" | "kanji" | "tata-bahasa" | "bacaan";
  id: string;
  title: string;
  subtitle: string;
  level: JlptLevel;
}

/** Pencarian sederhana lintas materi untuk halaman kamus. */
export function searchContent(query: string): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const hits: SearchHit[] = [];

  for (const item of vocab) {
    const haystack = `${item.kanji} ${item.kana} ${item.romaji} ${item.meaning}`.toLowerCase();
    if (haystack.includes(q)) {
      hits.push({
        kind: "kosakata",
        id: item.id,
        title: item.kanji || item.kana,
        subtitle: `${item.kana} · ${item.meaning}`,
        level: item.level,
      });
    }
  }

  for (const item of kanji) {
    const haystack = `${item.character} ${item.meanings.join(" ")} ${[
      ...item.onyomi,
      ...item.kunyomi,
    ].join(" ")}`.toLowerCase();
    if (haystack.includes(q)) {
      hits.push({
        kind: "kanji",
        id: item.id,
        title: item.character,
        subtitle: item.meanings.join(", "),
        level: item.level,
      });
    }
  }

  for (const item of grammar) {
    const haystack = `${item.title} ${item.pattern} ${item.explanation}`.toLowerCase();
    if (haystack.includes(q)) {
      hits.push({
        kind: "tata-bahasa",
        id: item.id,
        title: item.title,
        subtitle: item.pattern,
        level: item.level,
      });
    }
  }

  for (const item of reading) {
    const haystack = `${item.title} ${item.translation}`.toLowerCase();
    if (haystack.includes(q)) {
      hits.push({
        kind: "bacaan",
        id: item.id,
        title: item.title,
        subtitle: "Bacaan pendek",
        level: item.level,
      });
    }
  }

  return hits.slice(0, 40);
}

export { SOURCE_CREDITS } from "./credits";
export type { Kana };
