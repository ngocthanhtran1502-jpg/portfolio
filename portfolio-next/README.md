# Portfolio Cá Nhân (v3 — Next.js, TypeScript & shadcn/ui)

Phiên bản nâng cấp đa trang của trang Portfolio cá nhân **Trần Thanh Ngọc** (`23130178` · `23VLTH` — Khoa Vật lý – Vật lý Kỹ thuật, Trường Đại học Khoa học Tự nhiên, ĐHQG-HCM) được xây dựng trên **Next.js App Router**, **TypeScript**, **Tailwind CSS v4** và **shadcn/ui**.

- **Mã nguồn GitHub:** https://github.com/ngocthanhtran1502-jpg/portfolio-next
- **Bản triển khai Production (Vercel):** https://portfolio-next.vercel.app

---

## Sơ đồ Route (App Router)

```text
app/
├── layout.tsx                  # Root Layout (Server): html lang="vi", ThemeProvider, Navbar, Footer
├── page.tsx                    # Route "/" (Server): Hero (next/image), Dự án, Biểu đồ, GitHub, Liên hệ
├── not-found.tsx               # Trang 404 tùy chỉnh (trả đúng HTTP status 404)
├── sitemap.ts                  # Tự động sinh /sitemap.xml cho SEO
├── robots.ts                   # Tự động sinh /robots.txt cho SEO
├── about/
│   └── page.tsx                # Route "/about" (Server): Hồ sơ cá nhân & nhóm kỹ năng chuyên môn
└── projects/
    ├── page.tsx                # Route "/projects" (Server): Danh sách dự án & lọc theo ?tag=
    └── [slug]/
        └── page.tsx            # Route động "/projects/[slug]" (Server): Chi tiết từng dự án + generateMetadata