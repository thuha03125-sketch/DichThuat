"use client";

import { Post } from "@/types/post";

interface PostItemProps {
  post: Post;
  onDelete: (id: string) => void;
  onEdit: (post: Post) => void;
}

export default function PostItem({ post, onDelete, onEdit }: PostItemProps) {
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <article className="group relative rounded-2xl border border-white/40 bg-white/70 p-5 shadow-md shadow-violet-500/5 backdrop-blur-xl transition-all hover:shadow-lg hover:shadow-violet-500/10 hover:border-violet-300/50 dark:border-white/10 dark:bg-white/5 dark:hover:border-violet-500/30 dark:hover:shadow-violet-500/10">
      <div className="mb-3 flex items-start justify-between gap-3">
        <h3 className="bg-gradient-to-r from-violet-800 to-purple-700 bg-clip-text text-base font-semibold leading-snug text-transparent dark:from-violet-200 dark:to-purple-200">
          {post.title}
        </h3>
        <div className="flex shrink-0 gap-1 sm:opacity-0 sm:transition sm:group-hover:opacity-100">
          <button
            onClick={() => onEdit(post)}
            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-violet-500 transition hover:bg-violet-100 hover:text-violet-700 dark:text-violet-400 dark:hover:bg-violet-950 dark:hover:text-violet-200"
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            <span className="hidden sm:inline">Sửa</span>
          </button>
          <button
            onClick={() => onDelete(post.id)}
            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-pink-400 transition hover:bg-pink-50 hover:text-pink-600 dark:hover:bg-pink-950 dark:hover:text-pink-300"
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            <span className="hidden sm:inline">Xóa</span>
          </button>
        </div>
      </div>
      <p className="whitespace-pre-wrap text-sm leading-relaxed text-violet-800/70 dark:text-violet-200/60">
        {post.content}
      </p>
      <div className="mt-4 flex items-center gap-2 text-xs text-violet-400/70 dark:text-violet-500">
        <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <time>{formatDate(post.createdAt)}</time>
        {post.updatedAt && (
          <span className="rounded-full bg-gradient-to-r from-violet-100 to-pink-100 px-2 py-0.5 text-[10px] font-medium text-violet-600 dark:from-violet-900/50 dark:to-pink-900/50 dark:text-violet-400">
            đã sửa
          </span>
        )}
      </div>
    </article>
  );
}
