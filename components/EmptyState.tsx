"use client";

interface EmptyStateProps {
  searchQuery?: string;
}

export default function EmptyState({ searchQuery }: EmptyStateProps) {
  if (searchQuery) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-violet-200/60 bg-white/40 py-16 backdrop-blur-sm dark:border-violet-800/30 dark:bg-white/5">
        <svg className="mb-3 h-10 w-10 text-violet-300 dark:text-violet-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <p className="bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-sm font-medium text-transparent dark:from-violet-300 dark:to-pink-300">Không tìm thấy bài viết</p>
        <p className="mt-1 text-xs text-violet-400 dark:text-violet-600">Thử tìm kiếm với từ khóa khác</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-violet-200/60 bg-white/40 py-16 backdrop-blur-sm dark:border-violet-800/30 dark:bg-white/5">
      <div className="animate-float">
        <svg className="h-12 w-12 text-violet-300 dark:text-violet-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
        </svg>
      </div>
      <p className="mt-3 bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-sm font-medium text-transparent dark:from-violet-300 dark:to-pink-300">Chưa có bài viết nào</p>
      <p className="mt-1 text-xs text-violet-400 dark:text-violet-600">Tạo bài viết đầu tiên của bạn!</p>
    </div>
  );
}
