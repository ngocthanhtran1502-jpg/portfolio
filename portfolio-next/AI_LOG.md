# Nhật ký sử dụng AI (AI_LOG.md)

- **Học phần:** Phát triển ứng dụng Web (`PHY10615`) — Bài tập 4: Portfolio v3 (Next.js)
- **Sinh viên thực hiện:** Trần Thanh Ngọc (`23130178`)

## Quá trình phối hợp với AI

1. **Chuyển đổi kiến trúc từ Vite/React sang Next.js App Router:**
   - Rà soát toàn bộ component từ tuần 6 để phân loại thành phần tĩnh hiển thị nội dung (Server Component) và thành phần cần tương tác người dùng (Client Component).
   - Thiết kế cấu trúc đa trang gồm `/`, `/about`, `/projects` và route động `/projects/[slug]`.
2. **Chuẩn hóa TypeScript & SEO:**
   - Xây dựng các kiểu dữ liệu `Profile`, `Project`, `SensorDataset`, `GitHubRepo` thay thế hoàn toàn JavaScript thuần, tránh sử dụng `any`.
   - Triển khai `generateMetadata` cho từng trang dự án và xử lý bất đồng bộ `await params` kết hợp `notFound()` để trả đúng mã HTTP 404.
3. **Tích hợp `shadcn/ui`, `next-themes` và `next/image`:**
   - Chuyển đổi các thẻ dự án và hộp thoại chi tiết sang `Card`, `Button`, `Dialog` của `shadcn/ui`.
   - Xử lý hydration an toàn cho nút chuyển Dark/Light mode với `useSyncExternalStore` để vượt qua kiểm tra `npm run lint` và `npm run build` không lỗi.