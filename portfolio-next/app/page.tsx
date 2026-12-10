import Image from "next/image";
import Link from "next/link";
import { getAllTags, profile, projects } from "@/lib/projects";
import { Button } from "@/components/ui/button";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";
import { SensorChart } from "@/components/SensorChart";
import { GitHubRepos } from "@/components/GitHubRepos";
import { ContactForm } from "@/components/ContactForm";

export default function HomePage() {
  const tags = getAllTags();

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="flex flex-col-reverse items-start justify-between gap-10 border-b border-border pb-12 pt-4 md:flex-row md:items-center">
        <div className="space-y-4">
          <p className="font-mono text-sm font-medium text-cyan-600 dark:text-cyan-400">
            {profile.subtitle}
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {profile.greeting}
          </h1>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-sm text-muted-foreground">
            <span>📍 {profile.location}</span>
            <span aria-hidden="true">|</span>
            <span>📞 {profile.phone}</span>
            <span aria-hidden="true">|</span>
            <span>
              ✉️{" "}
              <a
                href={`mailto:${profile.email}`}
                className="underline underline-offset-4 hover:text-foreground"
              >
                {profile.email}
              </a>
            </span>
            <span aria-hidden="true">|</span>
            <span>
              🔗{" "}
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4 hover:text-foreground"
              >
                {profile.linkedinLabel}
              </a>
            </span>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild>
              <Link href="/projects">Xem tất cả dự án</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/about">Hồ sơ & Kỹ năng</Link>
            </Button>
          </div>
        </div>

        {/* Khung ảnh next/image hiệu ứng tone lạnh */}
        <div className="group relative shrink-0">
          <div
            aria-hidden="true"
            className="absolute -inset-2 rounded-2xl bg-gradient-to-tr from-cyan-500/25 via-sky-400/10 to-transparent opacity-75 blur-md transition duration-500 group-hover:opacity-100"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-2xl border border-cyan-500/45 transition-transform duration-300 group-hover:translate-x-1.5 group-hover:translate-y-1.5"
          />
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-md">
            <Image
              src={profile.avatar}
              alt={`Ảnh chân dung ${profile.fullName}`}
              width={208}
              height={208}
              priority
              className="h-44 w-44 object-cover transition duration-500 group-hover:scale-105 md:h-52 md:w-52"
            />
          </div>
        </div>
      </section>

      {/* Dự án nổi bật */}
      <section id="projects" className="space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Dự án tiêu biểu</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Bấm vào tên dự án để mở trang chi tiết riêng (SEO) hoặc xem nhanh bằng hộp thoại.
            </p>
          </div>
        </div>
        <ProjectsExplorer projects={projects} tags={tags} />
      </section>

      {/* Biểu đồ cảm biến */}
      <section id="measurements">
        <SensorChart />
      </section>

      {/* GitHub Repositories */}
      <section id="repos" className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">Repo GitHub</h2>
        <GitHubRepos username={profile.githubUsername} />
      </section>

      {/* Liên hệ */}
      <section id="contact" className="space-y-4 border-t border-border pt-10">
        <h2 className="text-2xl font-bold tracking-tight">Liên hệ</h2>
        <ContactForm />
      </section>
    </div>
  );
}