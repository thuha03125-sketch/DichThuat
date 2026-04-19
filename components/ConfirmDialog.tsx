"use client";

import { useEffect } from "react";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = "Xóa",
  cancelLabel = "Hủy",
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-violet-950/30 backdrop-blur-sm animate-fade-in" onClick={onCancel} />
      <div className="relative w-full max-w-sm rounded-2xl border border-white/40 bg-white/90 p-6 shadow-xl shadow-violet-500/10 backdrop-blur-xl animate-scale-in dark:border-white/10 dark:bg-[#0c0a1d]/90">
        <h3 className="bg-gradient-to-r from-violet-700 to-pink-600 bg-clip-text text-base font-semibold text-transparent dark:from-violet-300 dark:to-pink-300">{title}</h3>
        <p className="mt-2 text-sm text-violet-700/70 dark:text-violet-300/70">{message}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="rounded-lg border border-violet-200 bg-white/80 px-4 py-2 text-sm font-medium text-violet-700 transition hover:bg-violet-50 dark:border-violet-800/50 dark:bg-white/10 dark:text-violet-300 dark:hover:bg-white/15"
          >
            {cancelLabel}
          </button>
          <button
            onClick={onConfirm}
            className="rounded-lg bg-gradient-to-r from-pink-600 to-rose-500 px-4 py-2 text-sm font-medium text-white shadow-md shadow-pink-500/20 transition hover:shadow-lg hover:shadow-pink-500/30 hover:brightness-110"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
