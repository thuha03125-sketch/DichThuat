"use client";

import { useState, useEffect } from "react";
import { Post, PostFormData } from "@/types/post";

interface PostFormProps {
  onSubmit: (data: PostFormData) => void;
  editingPost: Post | null;
  onCancelEdit: () => void;
}

const TITLE_MIN = 3;
const CONTENT_MIN = 5;

export default function PostForm({ onSubmit, editingPost, onCancelEdit }: PostFormProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [errors, setErrors] = useState<{ title?: string; content?: string }>({});
  const [touched, setTouched] = useState<{ title?: boolean; content?: boolean }>({});

  useEffect(() => {
    if (editingPost) {
      setTitle(editingPost.title);
      setContent(editingPost.content);
      setErrors({});
      setTouched({});
    }
  }, [editingPost]);

  const validateField = (field: "title" | "content", value: string) => {
    if (field === "title") {
      if (!value.trim()) return "Tiêu đề không được để trống";
      if (value.trim().length < TITLE_MIN) return `Tối thiểu ${TITLE_MIN} ký tự`;
    }
    if (field === "content") {
      if (!value.trim()) return "Nội dung không được để trống";
      if (value.trim().length < CONTENT_MIN) return `Tối thiểu ${CONTENT_MIN} ký tự`;
    }
    return undefined;
  };

  const validate = (): boolean => {
    const newErrors = {
      title: validateField("title", title),
      content: validateField("content", content),
    };
    setErrors(newErrors);
    return !newErrors.title && !newErrors.content;
  };

  const handleBlur = (field: "title" | "content") => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, field === "title" ? title : content) }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ title: true, content: true });
    if (!validate()) return;
    onSubmit({ title: title.trim(), content: content.trim() });
    setTitle("");
    setContent("");
    setErrors({});
    setTouched({});
  };

  const handleCancel = () => {
    setTitle("");
    setContent("");
    setErrors({});
    setTouched({});
    onCancelEdit();
  };

  const showError = (field: "title" | "content") => touched[field] && errors[field];

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-white/40 bg-white/70 p-6 shadow-lg shadow-violet-500/5 backdrop-blur-xl dark:border-white/10 dark:bg-white/5 dark:shadow-violet-500/10">
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-pink-500 shadow-md shadow-violet-500/20">
          <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </div>
        <h2 className="bg-gradient-to-r from-violet-700 to-pink-600 bg-clip-text text-base font-semibold text-transparent dark:from-violet-300 dark:to-pink-300">
          {editingPost ? "Chỉnh sửa bài viết" : "Tạo bài viết mới"}
        </h2>
      </div>

      <div>
        <label htmlFor="title" className="mb-1.5 block text-sm font-medium text-violet-700 dark:text-violet-300">
          Tiêu đề <span className="text-pink-400">*</span>
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={() => handleBlur("title")}
          placeholder="Nhập tiêu đề bài viết..."
          className={`w-full rounded-xl border bg-white/80 px-4 py-2.5 text-sm text-violet-950 placeholder-violet-300 outline-none transition focus:ring-2 dark:bg-white/10 dark:text-violet-100 dark:placeholder-violet-500 ${
            showError("title")
              ? "border-pink-300 focus:border-pink-500 focus:ring-pink-500/20 dark:border-pink-700 dark:focus:border-pink-400 dark:focus:ring-pink-400/20"
              : "border-violet-200 focus:border-violet-500 focus:ring-violet-500/20 dark:border-violet-800/50 dark:focus:border-violet-400 dark:focus:ring-violet-400/20"
          }`}
        />
        <div className="mt-1.5 flex items-center justify-between">
          {showError("title") ? (
            <p className="text-xs text-pink-500">{errors.title}</p>
          ) : (
            <span />
          )}
          <span className="text-xs text-violet-400 dark:text-violet-600">{title.trim().length} ký tự</span>
        </div>
      </div>

      <div>
        <label htmlFor="content" className="mb-1.5 block text-sm font-medium text-violet-700 dark:text-violet-300">
          Nội dung <span className="text-pink-400">*</span>
        </label>
        <textarea
          id="content"
          rows={5}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onBlur={() => handleBlur("content")}
          placeholder="Viết nội dung bài viết của bạn..."
          className={`w-full resize-none rounded-xl border bg-white/80 px-4 py-2.5 text-sm leading-relaxed text-violet-950 placeholder-violet-300 outline-none transition focus:ring-2 dark:bg-white/10 dark:text-violet-100 dark:placeholder-violet-500 ${
            showError("content")
              ? "border-pink-300 focus:border-pink-500 focus:ring-pink-500/20 dark:border-pink-700 dark:focus:border-pink-400 dark:focus:ring-pink-400/20"
              : "border-violet-200 focus:border-violet-500 focus:ring-violet-500/20 dark:border-violet-800/50 dark:focus:border-violet-400 dark:focus:ring-violet-400/20"
          }`}
        />
        <div className="mt-1.5 flex items-center justify-between">
          {showError("content") ? (
            <p className="text-xs text-pink-500">{errors.content}</p>
          ) : (
            <span />
          )}
          <span className="text-xs text-violet-400 dark:text-violet-600">{content.trim().length} ký tự</span>
        </div>
      </div>

      <div className="flex gap-3 pt-1">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-pink-500 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-violet-500/25 transition hover:shadow-xl hover:shadow-violet-500/30 hover:brightness-110 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-violet-500/50"
        >
          {editingPost ? (
            <>
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Cập nhật
            </>
          ) : (
            <>
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Đăng bài
            </>
          )}
        </button>
        {editingPost && (
          <button
            type="button"
            onClick={handleCancel}
            className="rounded-xl border border-violet-200 bg-white/80 px-5 py-2.5 text-sm font-medium text-violet-700 transition hover:bg-violet-50 active:scale-[0.98] dark:border-violet-800/50 dark:bg-white/10 dark:text-violet-300 dark:hover:bg-white/15"
          >
            Hủy
          </button>
        )}
      </div>
    </form>
  );
}
