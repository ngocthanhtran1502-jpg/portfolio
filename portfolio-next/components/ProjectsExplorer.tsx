"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import { TagFilter } from "@/components/TagFilter";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type ProjectsExplorerProps = {
  projects: Project[];
  tags: string[];
  initialTag?: string;
};

export function ProjectsExplorer({
  projects,
  tags,
  initialTag = "",
}: ProjectsExplorerProps) {
  const [activeTag, setActiveTag] = useState<string>(initialTag);
  const [query, setQuery] = useState<string>("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesTag = activeTag === "" || project.tags.includes(activeTag);
      const matchesQuery =
        normalized === "" ||
        project.title.toLowerCase().includes(normalized) ||
        project.summary.toLowerCase().includes(normalized);
      return matchesTag && matchesQuery;
    });
  }, [projects, activeTag, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          Đang hiện <strong className="text-foreground">{filteredProjects.length}</strong> /{" "}
          {projects.length} dự án
        </p>

        <label className="relative block w-full sm:w-72">
          <span className="sr-only">Tìm theo tên dự án</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm theo tên dự án..."
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-cyan-500"
          />
        </label>
      </div>

      <TagFilter tags={tags} activeTag={activeTag} onChange={setActiveTag} />

      {filteredProjects.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="py-10 text-center text-sm text-muted-foreground">
            Không tìm thấy dự án phù hợp với bộ lọc hiện tại.
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <Card
              key={project.slug}
              className="flex flex-col justify-between transition hover:border-cyan-500/60"
            >
              <CardHeader>
                <CardTitle className="text-base leading-snug">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="transition hover:text-cyan-600 dark:hover:text-cyan-400"
                  >
                    {project.title}
                  </Link>
                </CardTitle>
                <CardDescription className="line-clamp-3 pt-1 text-sm">
                  {project.summary}
                </CardDescription>
              </CardHeader>

              <CardContent className="pt-0">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-cyan-500/10 px-2 py-0.5 font-mono text-xs text-cyan-700 dark:text-cyan-300"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </CardContent>

              <CardFooter className="flex items-center justify-between gap-2 pt-0">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedProject(project)}
                  className="px-2 text-xs text-muted-foreground hover:text-foreground"
                >
                  Xem nhanh
                </Button>
                <Button asChild variant="link" size="sm" className="px-0 text-xs text-cyan-600 dark:text-cyan-400">
                  <Link href={`/projects/${project.slug}`}>Trang chi tiết →</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      <Dialog
        open={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        <DialogContent className="sm:max-w-lg">
          {selectedProject && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedProject.title}</DialogTitle>
                <DialogDescription className="font-mono text-xs">
                  {selectedProject.role} · {selectedProject.period}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                <p>{selectedProject.description}</p>
                <ul className="list-disc space-y-1 pl-5 text-foreground/90">
                  {selectedProject.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <DialogFooter className="gap-2 sm:justify-between">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setSelectedProject(null)}
                >
                  Đóng
                </Button>
                <Button asChild>
                  <Link href={`/projects/${selectedProject.slug}`}>
                    Mở trang dự án đầy đủ
                  </Link>
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}