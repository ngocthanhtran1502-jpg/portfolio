import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { profile } from "@/lib/projects";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Giới thiệu",
  description:
    "Thông tin học vấn, định hướng Hardware Security, vi mạch số và kỹ năng lập trình của Trần Thanh Ngọc.",
};

const skillGroups = [
  {
    title: "Phần cứng, Vi mạch & Nhúng",
    items: ["Verilog HDL", "Quartus II & ModelSim", "FPGA (Cyclone II)", "ESP32 & Cảm biến IoT"],
  },
  {
    title: "Khoa học dữ liệu & Tín hiệu",
    items: ["Python (NumPy, SciPy, Scikit-learn)", "Xử lý ảnh & tín hiệu (FFT, Wavelet)", "Phân tích dữ liệu thực nghiệm"],
  },
  {
    title: "Phát triển Web & Kiểm thử",
    items: ["Next.js & React", "TypeScript & Tailwind CSS", "SQL Server / Prisma", "Kiểm thử phần mềm (Software Testing)"],
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-10">
      <section className="flex flex-col items-start gap-8 border-b border-border pb-10 sm:flex-row sm:items-center">
        <Image
          src={profile.avatar}
          alt={`Ảnh đại diện ${profile.fullName}`}
          width={160}
          height={160}
          className="h-36 w-36 rounded-2xl border border-border object-cover shadow-sm sm:h-40 sm:w-40"
        />

        <div className="space-y-3">
          <p className="font-mono text-xs text-cyan-600 dark:text-cyan-400">
            MSSV: {profile.studentId} · Lớp: {profile.className}
          </p>
          <h1 className="text-3xl font-bold tracking-tight">{profile.fullName}</h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {profile.bio}
          </p>
          <div className="pt-1">
            <Button asChild size="sm">
              <Link href="/projects">Khám phá các dự án đã làm →</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold tracking-tight">Kỹ năng chuyên môn</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {skillGroups.map((group) => (
            <Card key={group.title}>
              <CardHeader>
                <CardTitle className="text-base">{group.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
                  {group.items.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}