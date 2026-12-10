"use client";

import { Button } from "@/components/ui/button";

type TagFilterProps = {
  tags: string[];
  activeTag: string;
  onChange: (tag: string) => void;
};

export function TagFilter({ tags, activeTag, onChange }: TagFilterProps) {
  return (
    <div role="group" aria-label="Lọc dự án theo công nghệ" className="flex flex-wrap gap-2">
      <Button
        type="button"
        size="sm"
        variant={activeTag === "" ? "default" : "outline"}
        aria-pressed={activeTag === ""}
        onClick={() => onChange("")}
        className="rounded-full font-mono text-xs"
      >
        Tất cả
      </Button>

      {tags.map((tag) => {
        const isActive = activeTag === tag;
        return (
          <Button
            key={tag}
            type="button"
            size="sm"
            variant={isActive ? "default" : "outline"}
            aria-pressed={isActive}
            onClick={() => onChange(isActive ? "" : tag)}
            className="rounded-full font-mono text-xs"
          >
            {tag}
          </Button>
        );
      })}
    </div>
  );
}