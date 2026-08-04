"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { formatDateTime } from "@/lib/format-date";
import { iconMap, type Comment } from "@/components/guestbook";
import { Cpu } from "lucide-react";

export default function AllCommentsPage() {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/comments")
      .then((res) => res.json())
      .then((data) => {
        setComments(data.comments ?? []);
        setLoading(false);
      });
  }, []);

  return (
    <section className="mx-auto max-w-3xl px-6 py-24">
      <Reveal>
        <Link
          href="/contact"
          className="text-sm text-[#8a8a8a] hover:text-[#c0c0c0]"
        >
          ← Back to Contact
        </Link>

        <h1 className="text-metallic mt-4 font-display text-4xl font-bold">
          All Comments
        </h1>
        <div className="mt-3 h-1 w-16 rounded-full bg-[linear-gradient(90deg,_#ffffff,_#8a8a8a)]" />
        <p className="mt-4 text-[#8a8a8a]">
          Every message left in the guestbook since day one.
        </p>
      </Reveal>

      <div className="mt-10 space-y-4">
        {loading && <p className="text-sm text-[#8a8a8a]">Loading...</p>}
        {!loading && comments.length === 0 && (
          <p className="text-sm text-[#8a8a8a]">No comments yet.</p>
        )}
        {comments.map((c, i) => {
          const Icon = iconMap[c.icon] ?? Cpu;
          return (
            <Reveal key={c.id} delay={i * 30}>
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
    </section>
  );
}