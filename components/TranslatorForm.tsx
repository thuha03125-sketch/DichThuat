"use client";

import { useState, useEffect, useRef } from "react";
import { Direction, DIRECTION_LABELS } from "@/types/translator";

interface TranslatorFormProps {
  direction: Direction;
  onDirectionChange: (d: Direction) => void;
  onTranslate: (text: string) => void;
  loading: boolean;
}

export default function TranslatorForm({
  direction,
  onDirectionChange,
  onTranslate,
  loading,
}: TranslatorFormProps) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) {
      setError("Vui lòng nhập văn bản cần dịch");
      return;
    }
    setError("");
    onTranslate(text.trim());
  };

  const handleTextChange = (value: string) => {
    setText(value);
    if (error && value.trim()) setError("");

    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (value.trim().length >= 2) {
      debounceRef.current = setTimeout(() => {
        onTranslate(value.trim());
      }, 1200);
    }
  };

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  const toggleDirection = () => {
    onDirectionChange(direction === "vi2zh" ? "zh2vi" : "vi2zh");
  };

  const label = DIRECTION_LABELS[direction];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="rounded-lg bg-gradient-to-r from-violet-100 to-purple-100 px-3 py-1.5 text-sm font-semibold text-violet-700 dark:from-violet-900/50 dark:to-purple-900/50 dark:text-violet-300">
            {label.source}
          </span>

          <button
            type="button"
            onClick={toggleDirection}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-pink-500 text-white shadow-md shadow-violet-500/25 transition hover:shadow-lg hover:shadow-violet-500/30 hover:scale-110 active:scale-95"
            aria-label="Đổi chiều dịch"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
            </svg>
          </button>

          <span className="rounded-lg bg-gradient-to-r from-pink-100 to-rose-100 px-3 py-1.5 text-sm font-semibold text-pink-700 dark:from-pink-900/50 dark:to-rose-900/50 dark:text-pink-300">
            {label.target}
          </span>
        </div>
      </div>

      <div className="relative">
        <textarea
          value={text}
          onChange={(e) => handleTextChange(e.target.value)}
          placeholder={`Nhập văn bản ${label.source.toLowerCase()}...`}
          rows={6}
          className="w-full resize-none rounded-2xl border border-violet-200/60 bg-white/70 px-5 py-4 text-base leading-relaxed text-violet-950 placeholder-violet-300 outline-none backdrop-blur-sm transition focus:border-violet-400 focus:ring-2 focus:ring-violet-500/20 dark:border-violet-800/40 dark:bg-white/10 dark:text-violet-100 dark:placeholder-violet-500 dark:focus:border-violet-400 dark:focus:ring-violet-400/20"
        />
        <div className="absolute bottom-3 right-4 text-xs text-violet-400 dark:text-violet-600">
          {text.length} ký tự
        </div>
      </div>

      {error && (
        <p className="animate-fade-in text-sm text-pink-500">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-pink-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:shadow-xl hover:shadow-violet-500/30 hover:brightness-110 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-violet-500/50"
      >
        {loading ? (
          <>
            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Đang dịch...
          </>
        ) : (
          <>
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
            </svg>
            Dịch
          </>
        )}
      </button>
    </form>
  );
}
