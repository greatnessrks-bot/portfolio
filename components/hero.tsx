import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";

export function Hero() {
  return (
    <section className="bg-black px-3 pb-16 pt-4 sm:px-4 sm:pt-6">
      <Reveal
        direction="up"
        className="shadow-metallic relative isolate w-full overflow-hidden rounded-3xl border border-[#2a2a2a]"
      >
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero-bg.jpg"
            alt=""
            fill
            priority
            className="object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-[linear-gradient(120deg,_rgba(0,0,0,0.75)_0%,_rgba(0,0,0,0.55)_60%,_rgba(0,0,0,0.3)_100%)]" />
        </div>

        <div className="relative z-10 flex flex-col-reverse items-center gap-10 p-8 py-38 sm:flex-row sm:items-center sm:justify-between sm:p-14 sm:py-50">
          <div className="max-w-xl text-center sm:text-left">
            <p className="font-mono-accent text-base uppercase tracking-widest text-[#8a8a8a] sm:text-lg">
              Hey there, I&apos;m
            </p>
            <h1 className="text-metallic font-display text-5xl font-bold sm:text-7xl">
              Greatness Ahamefule
            </h1>
            <div className="mt-5 rounded-2xl border border-[#3a3a3a]/50 bg-black/40 p-5 backdrop-blur-md">
              <p className="text-lg text-[#e5e5e5] sm:text-xl">
                I&apos;m a fullstack developer and i turn ideas and plans into
                fast, reliable apps and websites — from appealing interfaces
                and pages to the backend systems that power them and give
                them functionality. I care about writing code that works well
                and lasts.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-4 sm:justify-start">
              <Button
  render={<Link href="/contact" />}
  nativeButton={false}
  size="lg"
  className="btn-metallic border-0 px-8 py-6 text-lg"
>
  Hire Me
</Button>
<Button
  render={<Link href="#tech-stack" />}
  nativeButton={false}
  variant="outline"
  size="lg"
  className="border-[#4a4a4a] px-8 py-6 text-lg text-[#e5e5e5] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] hover:bg-white/5"
>
  See My Work
</Button>
            </div>
          </div>

          <div className="relative h-80 w-56 shrink-0 rounded-full bg-[linear-gradient(135deg,_#ffffff,_#8a8a8a_35%,_#3a3a3a_60%,_#e5e5e5_100%)] p-[3px] shadow-[0_0_35px_rgba(192,192,192,0.35)] sm:h-96 sm:w-72">
            <div className="relative h-full w-full overflow-hidden rounded-full bg-black">
              <Image
                src="/profile.jpg"
                alt="Your Name"
                fill
                priority
                sizes="320px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}