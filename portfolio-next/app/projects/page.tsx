import type { Metadata } from "next";
import { getAllTags, projects } from "@/lib/projects";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";

export const metadata: Metadata = {
  title: "Danh sách dự án",
  description:
    "Tổng hợp các dự án về Machine Learning, hệ thống nhúng IoT, mạch điện tử số và cơ sở dữ liệu của Trần Thanh Ngọc.",
};

type ProjectsPageProps = {
  searchParams: Promise<{ tag?: string }>;
};

export default async function ProjectsPage({ searchParams }: ProjectsPageProps) {
  const { tag } = await searchParams;
  const tags = getAllTags();
  const validTag = tag && tags.includes(tag) ? tag : "";

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-6">
        <h1 className="text-3xl font-bold tracking-tight">Dự án học thuật & Kỹ thuật</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Lọc theo thẻ công nghệ, tìm kiếm theo từ khóa hoặc mở từng trang dự án để xem chi tiết.
        </p>
      </div>

      <ProjectsExplorer projects={projects} tags={tags} initialTag={validTag} />
    </div>
  );
}