"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { projects, certificates } from "@/lib/data";
import { Badge } from "@/components/ui/badge";

type Tab = "projects" | "certificates";

export function PortfolioTabs() {
  const [tab, setTab] = useState<Tab>("projects");

  return (
    <section className="mx-auto max-w-5xl px-6 py-24">
      <Reveal>
        <p className="font-mono-accent text-xs uppercase tracking-widest text-[#8a8a8a]">
          Portfolio
        </p>
        <h1 className="text-metallic mt-2 font-display text-4xl font-bold">
          Portfolio Showcase
        </h1>
        <div className="mt-3 h-1 w-16 rounded-full bg-[linear-gradient(90deg,_#ffffff,_#8a8a8a)]" />
        <p className="mt-4 text-[#8a8a8a]">
          Explore my projects and certifications.
        </p>
      </Reveal>

      <div className="mt-10 inline-flex rounded-full border border-[#2a2a2a] bg-[#111111] p-1">
        <button
          onClick={() => setTab("projects")}
          className={`rounded-full px-6 py-2 font-display text-sm transition-colors ${
            tab === "projects"
              ? "bg-[#2a2a2a] text-[#e5e5e5]"
              : "text-[#8a8a8a] hover:text-[#c0c0c0]"
          }`}
        >
          Projects
        </button>
        <button
          onClick={() => setTab("certificates")}
          className={`rounded-full px-6 py-2 font-display text-sm transition-colors ${
            tab === "certificates"
              ? "bg-[#2a2a2a] text-[#e5e5e5]"
              : "text-[#8a8a8a] hover:text-[#c0c0c0]"
          }`}
        >
          Certificates
        </button>
      </div>

      {tab === "projects" && (
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 75}>
              <Link href={`/portfolio/${project.slug}`}>
                <div className="h-full overflow-hidden rounded-2xl border border-[#2a2a2a] bg-[#111111] transition-colors hover:border-[#4a4a4a]">
                  <div className="relative aspect-video w-full overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="p-6">
                    <p className="flex items-center gap-2 font-display text-lg font-bold text-[#e5e5e5]">
                      {"logo" in project && project.logo && (
                        <Image
                          src={project.logo}
                          alt=""
                          width={28}
                          height={28}
                          className="rounded-md"
                        />
                      )}
                      {project.title}
                    </p>
                    <p className="mt-2 text-sm text-[#8a8a8a]">
                      {project.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((t) => (
                        <Badge
                          key={t}
                          variant="secondary"
                          className="border border-[#2a2a2a] bg-[#1a1a1a] text-xs text-[#c0c0c0]"
                        >
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      )}

      {tab === "certificates" && (
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {certificates.map((cert, i) => (
            <Reveal key={cert.title} delay={i * 75}>
              <Link href={cert.link} target="_blank" rel="noopener noreferrer">
                <div className="overflow-hidden rounded-2xl border border-[#2a2a2a] bg-[#111111] transition-colors hover:border-[#4a4a4a]">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <p className="font-display font-semibold text-[#e5e5e5]">
                      {cert.title}
                    </p>
                    <p className="mt-1 text-sm text-[#8a8a8a]">
                      {cert.issuer} · {cert.year}
                    </p>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}