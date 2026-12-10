import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 py-20 text-center">
      <p className="font-mono text-sm font-semibold text-cyan-600 dark:text-cyan-400">
        404 · KHÔNG TÌM THẤY TRANG
      </p>
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        Đường dẫn này không tồn tại
      </h1>
      <p className="max-w-md text-sm text-muted-foreground">
        Dự án hoặc trang bạn đang truy cập có thể đã đổi địa chỉ. Bạn có thể quay về danh sách dự án để xem các nội dung hiện có.
      </p>
      <Button asChild>
        <Link href="/projects">Về trang Dự án</Link>
      </Button>
    </div>
  );
}