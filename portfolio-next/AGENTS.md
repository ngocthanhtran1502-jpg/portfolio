# Hướng dẫn dự án Portfolio v3 (Next.js & TypeScript)

## Luật dự án

1. **Phiên bản công nghệ:** Sử dụng Next.js App Router (`app/`), React 19, TypeScript strict mode, Tailwind CSS v4 và `shadcn/ui` (Radix). Không dùng Pages Router (`pages/`).
2. **Ranh giới Server và Client Component:**
   - Mặc định tất cả `layout.tsx` và `page.tsx` phải là **Server Component** (tuyệt đối không đặt `'use client'` ở đầu file `page.tsx` hoặc `layout.tsx`).
   - Chỉ thêm `'use client'` ở các component lá có state/event hoặc truy cập API trình duyệt (`ThemeToggle`, `ProjectsExplorer`, `TagFilter`, `SensorChart`, `GitHubRepos`, `ContactForm`, `ThemeProvider`).
3. **Quy tắc TypeScript:** Không lạm dụng kiểu `any`. Mọi dữ liệu dự án, cảm biến và phản hồi GitHub API phải định nghĩa `type` rõ ràng trong `lib/`.
4. **Route động & SEO:**
   - Trong `app/projects/[slug]/page.tsx`, luôn dùng `const { slug } = await params;` vì `params` là `Promise`.
   - Khi không tìm thấy dự án, bắt buộc gọi `notFound()` từ `next/navigation` để trả về HTTP status `404`.
   - Mỗi trang phải có `metadata` hoặc `generateMetadata` với `title` và `description` riêng.
5. **Tối ưu hình ảnh & Trợ năng:** Dùng `next/image` (`<Image>`) có khai báo rõ `width` và `height`; đảm bảo tương phản màu đạt chuẩn ở cả chế độ Tối và Sáng.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
