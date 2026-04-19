"use client";

import { useState } from "react";
import { TranslationResult, DIRECTION_LABELS } from "@/types/translator";

interface ResultBoxProps {
  result: TranslationResult | null;
  error: string | null;
}

export default function ResultBox({ result, error }: ResultBoxProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!result?.translatedText) return;
    try {
      await navigator.clipboard.writeText(result.translatedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
      const ta = document.createElement("textarea");
      ta.value = result.translatedText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (error) {
    return (
      <div className="animate-fade-in rounded-2xl border border-pink-200/60 bg-gradient-to-r from-pink-50 to-rose-50 p-5 dark:border-pink-800/40 dark:from-pink-950/30 dark:to-rose-950/30">
        <div className="flex items-start gap-3">
          <svg className="mt-0.5 h-5 w-5 shrink-0 text-pink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856C18.935 21 21 18.935 21 16.062V7.938C21 5.065 18.935 3 16.062 3H7.938C5.065 3 3 5.065 3 7.938v8.124C3 18.935 5.065 21 7.938 21z" />
          </svg>
          <div>
            <p className="text-sm font-semibold text-pink-700 dark:text-pink-300">Dịch thất bại</p>
            <p className="mt-1 text-sm text-pink-600/80 dark:text-pink-400/80">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="rounded-2xl border border-dashed border-violet-200/60 bg-white/30 py-16 text-center backdrop-blur-sm dark:border-violet-800/30 dark:bg-white/5">
        <div className="animate-float mx-auto mb-3">
          <svg className="mx-auto h-12 w-12 text-violet-300 dark:text-violet-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
          </svg>
        </div>
        <p className="bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-sm font-medium text-transparent dark:from-violet-300 dark:to-pink-300">
          Kết quả dịch sẽ hiển thị ở đây
        </p>
        <p className="mt-1 text-xs text-violet-400 dark:text-violet-600">Nhập văn bản và nhấn Dịch</p>
      </div>
    );
  }

  const label = DIRECTION_LABELS[result.direction];

  return (
    <div className="animate-scale-in rounded-2xl border border-white/40 bg-white/70 p-5 shadow-lg shadow-violet-500/5 backdrop-blur-xl dark:border-white/10 dark:bg-white/5 dark:shadow-violet-500/10">
      <div className="mb-3 flex items-center justify-between">
        <span className="rounded-lg bg-gradient-to-r from-pink-100 to-rose-100 px-2.5 py-1 text-xs font-semibold text-pink-700 dark:from-pink-900/50 dark:to-rose-900/50 dark:text-pink-300">
          {label.target}
        </span>
        <button
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-violet-500 transition hover:bg-violet-100 hover:text-violet-700 dark:text-violet-400 dark:hover:bg-violet-950 dark:hover:text-violet-200"
        >
          {copied ? (
            <>
              <svg className="h-3.5 w-3.5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Đã copy!
            </>
          ) : (
            <>
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Copy
            </>
          )}
        </button>
      </div>
      <p className="whitespace-pre-wrap text-lg leading-relaxed text-violet-900 dark:text-violet-100">
        {result.translatedText}
      </p>
    </div>
  );
}
