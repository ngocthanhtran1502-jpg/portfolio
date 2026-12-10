"use client";

import { useEffect, useState } from "react";
import { fetchUserRepos, type GitHubRepo } from "@/lib/github";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type GitHubReposProps = {
  username: string;
};

export function GitHubRepos({ username }: GitHubReposProps) {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    fetchUserRepos(username)
      .then((data) => {
        if (!active) return;
        setRepos(data);
        setError(null);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Không thể tải danh sách repo");
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [username]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <Card key={item} className="animate-pulse">
            <CardHeader>
              <div className="h-4 w-32 rounded bg-muted" />
              <div className="mt-2 h-3 w-full rounded bg-muted" />
            </CardHeader>
          </Card>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <Card className="border-destructive/50">
        <CardContent className="py-6 text-sm text-destructive">
          Lỗi tải GitHub API: {error}
        </CardContent>
      </Card>
    );
  }

  if (repos.length === 0) {
    return (
      <Card>
        <CardContent className="py-6 text-sm text-muted-foreground">
          Chưa có repository công khai nào trên tài khoản {username}.
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {repos.map((repo) => (
        <Card
          key={repo.id}
          className="transition hover:border-cyan-500/60"
        >
          <CardHeader>
            <CardTitle className="text-base">
              <a
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-cyan-600 hover:underline dark:text-cyan-400"
              >
                {repo.name}
              </a>
            </CardTitle>
            <CardDescription className="line-clamp-2 text-xs">
              {repo.description ?? "Kho mã nguồn học tập và dự án cá nhân."}
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-0">
            {repo.language && (
              <span className="rounded border border-border px-2 py-0.5 font-mono text-xs text-muted-foreground">
                {repo.language}
              </span>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}