import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiReact,
  SiNodedotjs,
  SiShadcnui,
  SiJavascript,
  SiKotlin,
  SiVite,
  SiMui,
  SiPostgresql,
} from "react-icons/si";
import { Reveal } from "@/components/reveal";
import { techStack } from "@/lib/data";

const icons: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  "Next.js": SiNextdotjs,
  TypeScript: SiTypescript,
  "Tailwind CSS": SiTailwindcss,
  React: SiReact,
  "Node.js": SiNodedotjs,
  "ShadCN UI": SiShadcnui,
  JavaScript: SiJavascript,
  Kotlin: SiKotlin,
  "Vite.js": SiVite,
  "Material UI": SiMui,
  PostgreSQL: SiPostgresql,
};

const colors: Record<string, string> = {
  "Next.js": "#ffffff",
  TypeScript: "#3178c6",
  "Tailwind CSS": "#38bdf8",
  React: "#61dafb",
  "Node.js": "#68a063",
  "ShadCN UI": "#e5e5e5",
  JavaScript: "#f7df1e",
  Kotlin: "#a97bff",
  "Vite.js": "#bd34fe",
  "Material UI": "#007fff",
  PostgreSQL: "#4169e1",
};

export function TechStack() {
  return (
    <section id="tech-stack" className="mx-auto max-w-5xl px-6 py-24">
      <Reveal>
        <h2 className="text-metallic font-display text-3xl font-bold">
          Tech Stack
        </h2>
        <div className="mt-3 h-1 w-16 rounded-full bg-[linear-gradient(90deg,_#ffffff,_#8a8a8a)]" />
        <p className="mt-4 text-[#8a8a8a]">
          The core technologies I build with day to day.
        </p>
      </Reveal>

      <div className="mt-10 flex flex-wrap justify-center gap-4">
        {techStack.map((item, i) => {
          const Icon = icons[item.name];
          return (
            <Reveal
              key={item.name}
              delay={i * 75}
              className="basis-[calc(50%-0.5rem)] sm:basis-[calc(33.333%-0.67rem)] md:basis-[calc(20%-0.8rem)]"
            >
              <div className="flex flex-col items-center gap-3 rounded-2xl border border-[#2a2a2a] bg-[#111111] px-4 py-8 text-center transition-colors hover:border-[#4a4a4a]">
                {Icon && (
                  <Icon
                    className="h-10 w-10"
                    style={{ color: colors[item.name] ?? "#e5e5e5" }}
                  />
                )}
                <div>
                  <p
                    className="font-display font-semibold"
                    style={{ color: colors[item.name] ?? "#e5e5e5" }}
                  >
                    {item.name}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-wide text-[#8a8a8a]">
                    {item.category}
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