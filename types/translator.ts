export type Direction = "vi2zh" | "zh2vi";

export interface TranslationResult {
  sourceText: string;
  translatedText: string;
  direction: Direction;
  timestamp: number;
}

export interface HistoryEntry {
  id: string;
  sourceText: string;
  translatedText: string;
  direction: Direction;
  timestamp: number;
}

export const DIRECTION_LABELS: Record<Direction, { source: string; target: string }> = {
  vi2zh: { source: "Tiếng Việt", target: "Tiếng Trung" },
  zh2vi: { source: "Tiếng Trung", target: "Tiếng Việt" },
};

export const LANG_PAIR: Record<Direction, string> = {
  vi2zh: "vi|zh-CN",
  zh2vi: "zh-CN|vi",
};
