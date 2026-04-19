"use client";

import { Post } from "@/types/post";
import PostItem from "./PostItem";
import SearchBar from "./SearchBar";
import EmptyState from "./EmptyState";

interface PostListProps {
  posts: Post[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onDelete: (id: string) => void;
  onEdit: (post: Post) => void;
}

export default function PostList({ posts, searchQuery, onSearchChange, onDelete, onEdit }: PostListProps) {
  const filtered = posts.filter((post) => {
    const q = searchQuery.toLowerCase();
    return post.title.toLowerCase().includes(q) || post.content.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="bg-gradient-to-r from-violet-700 to-pink-600 bg-clip-text text-sm font-semibold text-transparent dark:from-violet-300 dark:to-pink-300">
          Bài viết <span className="font-normal text-violet-400 dark:text-violet-500">({filtered.length})</span>
        </h2>
      </div>
      <SearchBar value={searchQuery} onChange={onSearchChange} />
      {filtered.length === 0 ? (
        <EmptyState searchQuery={searchQuery} />
      ) : (
        <div className="grid gap-3">
          {filtered.map((post) => (
            <PostItem key={post.id} post={post} onDelete={onDelete} onEdit={onEdit} />
          ))}
        </div>
      )}
    </div>
  );
}
