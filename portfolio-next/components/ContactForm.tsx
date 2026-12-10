"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<{ type: "error" | "success"; text: string } | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.includes("@") || message.trim().length < 5) {
      setStatus({
        type: "error",
        text: "Vui lòng nhập đầy đủ họ tên, email hợp lệ và lời nhắn tối thiểu 5 ký tự.",
      });
      return;
    }

    setStatus({
      type: "success",
      text: `Cảm ơn ${name.trim()}, lời nhắn của bạn đã được ghi nhận!`,
    });
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="max-w-xl space-y-4">
      <div>
        <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium">
          Họ tên
        </label>
        <input
          id="contact-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
        />
      </div>

      <div>
        <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium">
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium">
          Lời nhắn
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
        />
      </div>

      {status && (
        <p
          role="status"
          className={
            status.type === "error"
              ? "text-sm text-destructive"
              : "text-sm text-cyan-600 dark:text-cyan-400"
          }
        >
          {status.text}
        </p>
      )}

      <Button type="submit">Gửi</Button>
    </form>
  );
}