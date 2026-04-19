"use client";

import { Toast as ToastType } from "@/types/post";

interface ToastContainerProps {
  toasts: ToastType[];
  onRemove: (id: string) => void;
}

const iconMap = {
  success: (
    <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  ),
  error: (
    <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
  info: (
    <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
};

const colorMap = {
  success: "bg-gradient-to-r from-emerald-50 to-teal-50 text-emerald-800 border-emerald-200 shadow-lg shadow-emerald-500/10 dark:from-emerald-950 dark:to-teal-950 dark:text-emerald-300 dark:border-emerald-800",
  error: "bg-gradient-to-r from-pink-50 to-rose-50 text-pink-800 border-pink-200 shadow-lg shadow-pink-500/10 dark:from-pink-950 dark:to-rose-950 dark:text-pink-300 dark:border-pink-800",
  info: "bg-gradient-to-r from-violet-50 to-purple-50 text-violet-800 border-violet-200 shadow-lg shadow-violet-500/10 dark:from-violet-950 dark:to-purple-950 dark:text-violet-300 dark:border-violet-800",
};

export default function ToastContainer({ toasts, onRemove }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col gap-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium shadow-lg animate-slide-in ${colorMap[toast.type]}`}
          onClick={() => onRemove(toast.id)}
          role="alert"
        >
          {iconMap[toast.type]}
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  );
}
