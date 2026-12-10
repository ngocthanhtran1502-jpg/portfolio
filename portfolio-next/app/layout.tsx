import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Trần Thanh Ngọc | Portfolio",
    template: "%s | Trần Thanh Ngọc",
  },
  description:
    "Portfolio cá nhân của Trần Thanh Ngọc — Sinh viên Vật lý Tin học (HCMUS), định hướng Hardware Security, IoT và Khoa học dữ liệu.",
};

const navLinks = [
  { href: "/", label: "Trang chủ" },
  { href: "/about", label: "Giới thiệu" },
  { href: "/projects", label: "Dự án" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className={cn(geistMono.variable, "font-sans", geist.variable)}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex min-h-screen flex-col">
            <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-md">
              <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
                <Link
                  href="/"
                  className="text-base font-bold tracking-tight transition hover:text-cyan-600 dark:hover:text-cyan-400"
                >
                  Trần Thanh Ngọc
                </Link>

                <nav
                  aria-label="Điều hướng chính"
                  className="flex items-center gap-4 sm:gap-6"
                >
                  {navLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="text-sm font-medium text-muted-foreground transition hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <ThemeToggle />
                </nav>
              </div>
            </header>

            <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
              {children}
            </main>

            <footer className="border-t border-border/80 py-6 text-center text-xs text-muted-foreground">
              © 2026 Trần Thanh Ngọc · VNUHCM – University of Science
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}