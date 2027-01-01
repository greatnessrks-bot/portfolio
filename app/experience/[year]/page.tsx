import Link from "next/link";
import { notFound } from "next/navigation";
import { experience } from "@/lib/experience";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/reveal";

export default async function ExperienceYearPage({
  params,
}: {
  params: Promise<{ year: string }>;
}) {
  const { year } = await params;
  const data = experience.find((e) => e.year === Number(year));

  if (!data) notFound();

  return (
    <section className="mx-auto max-w-3xl px-6 py-24">
      <Reveal>
        <Link
          href="/"
          className="text-sm text-[#8a8a8a] hover:text-[#c0c0c0]"
        >
          ← Back
        </Link>

        <p className="mt-4 font-mono-accent text-xs uppercase tracking-widest text-[#8a8a8a]">
          {data.year}
        </p>
        <h1 className="text-metallic mt-2 font-display text-4xl font-bold sm:text-5xl">
          {data.title}
        </h1>
        <div className="mt-3 h-1 w-16 rounded-full bg-[linear-gradient(90deg,_#ffffff,_#8a8a8a)]" />
      </Reveal>

      <Reveal delay={100}>
        <div className="mt-8 flex flex-wrap gap-4">
          {data.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#2a2a2a] bg-[#111111] px-6 py-4"
            >
              <p className="text-xs uppercase tracking-wide text-[#8a8a8a]">
                {stat.label}
              </p>
              <p className="mt-1 font-display text-lg font-bold text-[#e5e5e5]">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal delay={200}>
        <div className="mt-12">
          <p className="font-display text-lg font-semibold text-[#e5e5e5]">
            Milestones
          </p>
          <ul className="mt-4 space-y-3">
            {data.milestones.map((milestone) => (
              <li key={milestone} className="flex gap-3 text-[#8a8a8a]">
                <span className="mt-1 text-[#c0c0c0]">•</span>
                <span>{milestone}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal delay={300}>
        <div className="mt-12">
          <p className="font-display text-lg font-semibold text-[#e5e5e5]">
            {"skillsHeading" in data ? data.skillsHeading : "Skills Gained"}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {data.skills.map((skill) => (
              <Badge
                key={skill}
                variant="secondary"
                className="border border-[#2a2a2a] bg-[#111111] text-[#c0c0c0]"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}