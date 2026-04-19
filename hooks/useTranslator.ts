"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { Direction, TranslationResult } from "@/types/translator";
import { translateText } from "@/services/translate";

interface UseTranslatorReturn {
  result: TranslationResult | null;
  loading: boolean;
  error: string | null;
  translate: (text: string, direction: Direction) => Promise<void>;
  clearResult: () => void;
}

export function useTranslator(): UseTranslatorReturn {
  const [result, setResult] = useState<TranslationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const translate = useCallback(async (text: string, direction: Direction) => {
    abortRef.current?.abort();
    const ctrl = new AbortController();
    abortRef.current = ctrl;

    setLoading(true);
    setError(null);

    try {
      const { translatedText } = await translateText(text, direction);
      if (ctrl.signal.aborted) return;
      setResult({ sourceText: text, translatedText, direction, timestamp: Date.now() });
    } catch (err) {
      if (ctrl.signal.aborted) return;
      const msg = err instanceof Error ? err.message : "Lỗi không xác định";
      setError(msg);
      setResult(null);
    } finally {
      if (!ctrl.signal.aborted) setLoading(false);
    }
  }, []);

  const clearResult = useCallback(() => {
    setResult(null);
    setError(null);
  }, []);

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  return { result, loading, error, translate, clearResult };
}
