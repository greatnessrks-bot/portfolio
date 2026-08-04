import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { tools } from "@/lib/data";

export function Tools() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-24">
      <Reveal direction="left">
        <p className="font-mono-accent text-xs uppercase tracking-widest text-[#8a8a8a]">
          02 / Toolkit
        </p>
        <div className="mt-2 flex items-center gap-4">
          <div className="h-8 w-1 rounded-full bg-[linear-gradient(180deg,_#ffffff,_#8a8a8a)]" />
          <h2 className="font-display text-3xl font-bold text-[#e5e5e5]">
            Tools I Use
          </h2>
        </div>
        <p className="mt-4 text-[#8a8a8a]">
          Software and platforms that are part of my everyday workflow.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {tools.map((tool, i) => (
          <Reveal key={tool.name} direction={i % 2 === 0 ? "left" : "right"} delay={i * 75}>
            <div className="group relative flex items-center gap-5 overflow-hidden rounded-2xl border border-[#2a2a2a] bg-[#111111] p-5 transition-all hover:translate-x-1 hover:border-[#4a4a4a]">
              <div className="absolute left-0 top-0 h-full w-1 bg-[linear-gradient(180deg,_#ffffff,_#6b6b6b)] opacity-0 transition-opacity group-hover:opacity-100" />

              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-2">
                <Image
                  src={tool.logo}
                  alt={tool.name}
                  width={40}
                  height={40}
                  className="h-full w-full object-contain"
                />
              </div>

              <div>
                <p className="font-display font-semibold text-[#e5e5e5]">
                  {tool.name}
                </p>
                <p className="mt-1 text-sm text-[#8a8a8a]">
                  {tool.description}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}