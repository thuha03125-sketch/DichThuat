"use client";

import { useState, useEffect, useCallback } from "react";
import { Post, PostFormData } from "@/types/post";

const STORAGE_KEY = "blog-posts";

function loadPosts(): Post[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function savePosts(posts: Post[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

export function usePosts() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setPosts(loadPosts());
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) savePosts(posts);
  }, [posts, mounted]);

  const createPost = useCallback((data: PostFormData) => {
    const newPost: Post = {
      id: crypto.randomUUID(),
      title: data.title,
      content: data.content,
      createdAt: new Date().toISOString(),
    };
    setPosts((prev) => [newPost, ...prev]);
  }, []);

  const updatePost = useCallback((id: string, data: PostFormData) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, title: data.title, content: data.content, updatedAt: new Date().toISOString() }
          : p
      )
    );
  }, []);

  const deletePost = useCallback((id: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  return { posts, mounted, createPost, updatePost, deletePost };
}
