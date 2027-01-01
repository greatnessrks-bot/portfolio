import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/reveal";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  return (
    <section className="mx-auto max-w-4xl px-6 py-24">
      <Reveal>
        <Link
          href="/portfolio"
          className="text-sm text-[#8a8a8a] hover:text-[#c0c0c0]"
        >
          ← Back to Portfolio
        </Link>

        <div className="relative mt-6 aspect-video w-full overflow-hidden rounded-2xl border border-[#2a2a2a]">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover object-top"
          />
        </div>

        <h1 className="text-metallic mt-4 font-display text-4xl font-bold sm:text-5xl">
          {project.title}
        </h1>
        <div className="mt-3 h-1 w-16 rounded-full bg-[linear-gradient(90deg,_#ffffff,_#8a8a8a)]" />

        <p className="mt-6 text-lg text-[#8a8a8a]">{project.description}</p>

        <div className="mt-6 flex flex-wrap gap-4">
          {project.liveUrl && (
            
             <a href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-metallic rounded-md px-6 py-2 text-sm font-medium"
            >
              {"liveLabel" in project ? project.liveLabel : "Live Site"}
            </a>
          )}
          {project.githubUrl && (
            
             <a href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-[#4a4a4a] px-6 py-2 text-sm font-medium text-[#e5e5e5] hover:bg-white/5"
            >
              GitHub
            </a>
          )}
        </div>

        <div className="mt-10">
          <p className="font-display text-lg font-semibold text-[#e5e5e5]">
            Key Features
          </p>
          <ul className="mt-4 space-y-2">
            {project.features.map((feature) => (
              <li key={feature} className="flex gap-2 text-[#8a8a8a]">
                <span className="text-[#c0c0c0]">•</span>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10">
          <p className="font-display text-lg font-semibold text-[#e5e5e5]">
            Technologies Used
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="border border-[#2a2a2a] bg-[#111111] text-[#c0c0c0]"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}