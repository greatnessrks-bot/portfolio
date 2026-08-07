"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Cpu,
  Terminal,
  CircuitBoard,
  Binary,
  Code2,
  Bug,
  Rocket,
  Database,
  Wifi,
  Gamepad2,
  Keyboard,
  HardDrive,
  Loader2,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Reveal } from "@/components/reveal";
import { formatDateTime } from "@/lib/format-date";

export const iconMap: Record<string, LucideIcon> = {
  Cpu,
  Terminal,
  CircuitBoard,
  Binary,
  Code2,
  Bug,
  Rocket,
  Database,
  Wifi,
  Gamepad2,
  Keyboard,
  HardDrive,
};

export type Comment = {
  id: number;
  name: string;
  comment: string;
  icon: string;
  created_at: string;
};

const PREVIEW_LIMIT = 5;

export function Guestbook() {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");

  async function loadComments() {
    const res = await fetch("/api/comments");
    const data = await res.json();
    setComments(data.comments ?? []);
    setLoading(false);
  }

  useEffect(() => {
    loadComments();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, comment }),
      });
      if (!res.ok) throw new Error("Failed");
      setName("");
      setComment("");
      setStatus("idle");
      loadComments();
    } catch {
      setStatus("error");
    }
  }

  const visibleComments = comments.slice(0, PREVIEW_LIMIT);

  return (
    <div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <Textarea
          placeholder="Leave a comment"
          rows={4}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          required
        />
        <Button
          type="submit"
          disabled={status === "sending"}
          className="btn-metallic flex items-center gap-2 border-0"
        >
          {status === "sending" && (
            <Loader2 className="h-4 w-4 animate-spin" />
          )}
          {status === "sending" ? "Posting..." : "Post Comment"}
        </Button>
        {status === "error" && (
          <p className="text-sm text-red-400">Something went wrong. Try again.</p>
        )}
      </form>

      <div className="mt-10">
        <p className="font-display text-sm font-semibold uppercase tracking-wide text-[#8a8a8a]">
          Posted Comments
        </p>

        {loading ? (
          <div className="mt-8 flex justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-[#8a8a8a]" />
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            {visibleComments.map((c, i) => {
              const Icon = iconMap[c.icon] ?? Cpu;
              return (
                <Reveal key={c.id} delay={i * 50}>
                  <div className="flex gap-4 rounded-2xl border border-[#2a2a2a] bg-[#111111] p-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#2a2a2a] bg-[#1a1a1a]">
                      <Icon className="h-5 w-5 text-[#c0c0c0]" />
                    </div>
                    <div>
                      <p className="font-display font-semibold text-[#e5e5e5]">
                        {c.name}
                      </p>
                      <p className="mt-1 text-sm text-[#8a8a8a]">{c.comment}</p>
                      <p className="mt-2 text-xs text-[#5a5a5a]">
                        {formatDateTime(c.created_at)}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        )}

        {comments.length > PREVIEW_LIMIT && (
          <div className="mt-6 text-center">
            <Link
              href="/contact/comments"
              className="text-sm text-[#8a8a8a] underline underline-offset-4 hover:text-[#c0c0c0]"
            >
              See more comments ({comments.length})
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}