import Link from "next/link";
import { experience } from "@/lib/experience";
import { Reveal } from "@/components/reveal";

export function ExperienceTimeline() {
  const years = [...experience].sort((a, b) => b.year - a.year);

  return (
    <section className="mx-auto max-w-5xl px-6 py-24">
      <div className="grid gap-12 sm:grid-cols-2">
        <Reveal direction="left">
          <p className="font-mono-accent text-xs uppercase tracking-widest text-[#8a8a8a]">
            03 / Timeline
          </p>
          <h2 className="text-metallic mt-2 font-display text-3xl font-bold">
            Years of Experience
          </h2>
          <div className="mt-3 h-1 w-16 rounded-full bg-[linear-gradient(90deg,_#ffffff,_#8a8a8a)]" />
          <p className="mt-4 text-[#8a8a8a]">
            I&apos;ve spent the last {years[0].year - years[years.length - 1].year}+ years turning ideas into
            working, shipped products — from my first lines of code to full
            production apps today. Click a year to see what I built and
            learned along the way.
          </p>
        </Reveal>

        <div className="relative">
          <div className="absolute bottom-3 left-6 top-3 w-px bg-[linear-gradient(180deg,_#ffffff_0%,_#3a3a3a_100%)] opacity-30" />

          <div className="flex flex-col gap-4">
            {years.map((item, i) => (
              <Reveal key={item.year} direction="right" delay={i * 100}>
                <Link
                  href={`/experience/${item.year}`}
                  className="group relative flex items-center gap-5 pl-1"
                >
                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#2a2a2a] bg-[#111111] transition-all group-hover:border-[#8a8a8a] group-hover:bg-[#1a1a1a]">
                    <div className="h-2 w-2 rounded-full bg-[#8a8a8a] transition-colors group-hover:bg-white" />
                  </div>

                  <div className="flex flex-1 items-center justify-between rounded-2xl border border-[#2a2a2a] bg-[#111111] px-6 py-5 transition-all group-hover:translate-x-1 group-hover:border-[#4a4a4a]">
                    <div>
                      <p className="font-display text-xl font-bold text-[#e5e5e5]">
                        {item.year}
                      </p>
                      <p className="text-sm text-[#8a8a8a]">{item.title}</p>
                    </div>
                    <span className="text-[#8a8a8a] transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}