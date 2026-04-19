"use client";

import { HistoryEntry, DIRECTION_LABELS } from "@/types/translator";

interface HistoryListProps {
  history: HistoryEntry[];
  onSelect: (entry: HistoryEntry) => void;
  onClear: () => void;
}

export default function HistoryList({ history, onSelect, onClear }: HistoryListProps) {
  if (history.length === 0) return null;

  const formatTime = (ts: number) =>
    new Date(ts).toLocaleDateString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="bg-gradient-to-r from-violet-700 to-pink-600 bg-clip-text text-sm font-semibold text-transparent dark:from-violet-300 dark:to-pink-300">
          Lịch sử dịch
        </h2>
        <button
          onClick={onClear}
          className="text-xs text-violet-400 transition hover:text-pink-500 dark:text-violet-600 dark:hover:text-pink-400"
        >
          Xóa tất cả
        </button>
      </div>

      <div className="grid gap-2">
        {history.map((entry) => {
          const label = DIRECTION_LABELS[entry.direction];
          return (
            <button
              key={entry.id}
              onClick={() => onSelect(entry)}
              className="group rounded-xl border border-white/40 bg-white/60 p-3 text-left backdrop-blur-sm transition hover:border-violet-300/50 hover:shadow-md hover:shadow-violet-500/5 dark:border-white/10 dark:bg-white/5 dark:hover:border-violet-500/30"
            >
              <div className="flex items-center gap-2 text-xs text-violet-400 dark:text-violet-600">
                <span>{label.source}</span>
                <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
                <span>{label.target}</span>
                <span className="ml-auto">{formatTime(entry.timestamp)}</span>
              </div>
              <p className="mt-1 truncate text-sm text-violet-800 dark:text-violet-200">
                {entry.sourceText}
              </p>
              <p className="truncate text-sm font-medium text-pink-600 dark:text-pink-400">
                {entry.translatedText}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
