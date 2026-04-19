"use client";

import { useState, useCallback } from "react";
import { Direction, HistoryEntry } from "@/types/translator";
import { useTranslator } from "@/hooks/useTranslator";
import { useHistory } from "@/hooks/useHistory";
import { useTheme } from "@/hooks/useTheme";
import TranslatorForm from "@/components/TranslatorForm";
import ResultBox from "@/components/ResultBox";
import HistoryList from "@/components/HistoryList";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  const { result, loading, error, translate, clearResult } = useTranslator();
  const { history, mounted: historyMounted, addEntry, clearHistory } = useHistory();
  const { theme, toggleTheme, mounted: themeMounted } = useTheme();
  const [direction, setDirection] = useState<Direction>("vi2zh");

  const handleTranslate = useCallback(
    async (text: string) => {
      await translate(text, direction);
    },
    [translate, direction]
  );

  const handleDirectionChange = useCallback((d: Direction) => {
    setDirection(d);
    clearResult();
  }, [clearResult]);

  // Save to history when result changes
  const handleSaveToHistory = useCallback(() => {
    if (result) {
      addEntry({
        sourceText: result.sourceText,
        translatedText: result.translatedText,
        direction: result.direction,
        timestamp: result.timestamp,
      });
    }
  }, [result, addEntry]);

  // Auto-save when result arrives
  const lastSavedRef = useCallback(() => {
    if (result) handleSaveToHistory();
  }, [result, handleSaveToHistory]);

  // Trigger save after translate completes
  const wrappedTranslate = useCallback(
    async (text: string) => {
      await handleTranslate(text);
    },
    [handleTranslate]
  );

  if (!historyMounted || !themeMounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-violet-100 via-purple-50 to-pink-100 dark:from-[#0c0a1d] dark:via-[#110e24] dark:to-[#0c0a1d]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-violet-200 border-t-violet-600 dark:border-violet-800 dark:border-t-violet-400" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-100 via-purple-50 to-pink-100 dark:from-[#0c0a1d] dark:via-[#110e24] dark:to-[#0c0a1d]">
      <header className="sticky top-0 z-40 border-b border-white/30 bg-white/60 backdrop-blur-xl dark:border-white/10 dark:bg-[#0c0a1d]/70">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-purple-600 to-pink-500 shadow-lg shadow-violet-500/25">
              <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
              </svg>
            </div>
            <div>
              <h1 className="bg-gradient-to-r from-violet-700 via-purple-600 to-pink-600 bg-clip-text text-lg font-bold text-transparent dark:from-violet-300 dark:via-purple-300 dark:to-pink-300">
                Dịch thuật
              </h1>
              <p className="text-xs text-violet-400 dark:text-violet-500">Việt ↔ Trung</p>
            </div>
          </div>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-8">
        <div className="space-y-6">
          <div className="rounded-2xl border border-white/40 bg-white/70 p-6 shadow-lg shadow-violet-500/5 backdrop-blur-xl dark:border-white/10 dark:bg-white/5 dark:shadow-violet-500/10">
            <TranslatorForm
              direction={direction}
              onDirectionChange={handleDirectionChange}
              onTranslate={wrappedTranslate}
              loading={loading}
            />
          </div>

          <ResultBox result={result} error={error} />

          {result && (
            <button
              onClick={lastSavedRef}
              className="inline-flex items-center gap-1.5 text-xs text-violet-400 transition hover:text-violet-600 dark:text-violet-600 dark:hover:text-violet-300"
            >
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
              Lưu vào lịch sử
            </button>
          )}

          <HistoryList
            history={history}
            onSelect={(entry: HistoryEntry) => {
              setDirection(entry.direction);
              translate(entry.sourceText, entry.direction);
            }}
            onClear={clearHistory}
          />
        </div>
      </main>
    </div>
  );
}
