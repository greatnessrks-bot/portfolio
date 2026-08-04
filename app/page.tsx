import { Hero } from "@/components/hero";
import { TechStack } from "@/components/tech-stack";
import { Tools } from "@/components/tools";
import { ExperienceTimeline } from "@/components/experience-timeline";

export default function Home() {
  return (
    <>
      <Hero />
      <TechStack />
      <Tools />
      <ExperienceTimeline />
    </>
  );
}