import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/lib/projects";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return {
      title: "Không tìm thấy dự án",
      description: "Dự án bạn tìm kiếm không tồn tại hoặc đã được di chuyển.",
    };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl space-y-8">
      <div className="space-y-3 border-b border-border pb-6">
        <Link
          href="/projects"
          className="inline-block font-mono text-xs text-cyan-600 hover:underline dark:text-cyan-400"
        >
          ← Quay lại danh sách dự án
        </Link>

        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          {project.title}
        </h1>

        <p className="font-mono text-xs text-muted-foreground">
          Vai trò: {project.role} · Thời gian: {project.period}
        </p>

        <div className="flex flex-wrap gap-2 pt-1">
          {project.tags.map((tag) => (
            <Link
              key={tag}
              href={`/projects?tag=${encodeURIComponent(tag)}`}
              className="rounded-md bg-cyan-500/10 px-2.5 py-0.5 font-mono text-xs text-cyan-700 transition hover:bg-cyan-500/20 dark:text-cyan-300"
            >
              #{tag}
            </Link>
          ))}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Tổng quan & Mục tiêu</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm leading-relaxed text-muted-foreground">
          <p>{project.description}</p>

          <div className="space-y-2 pt-2">
            <h2 className="font-semibold text-foreground">Kết quả & Điểm nổi bật</h2>
            <ul className="list-disc space-y-1.5 pl-5 text-foreground/90">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button asChild variant="outline">
          <Link href="/projects">Xem các dự án khác</Link>
        </Button>
        <Button asChild>
          <Link href="/#contact">Liên hệ trao đổi</Link>
        </Button>
      </div>
    </article>
  );
}