import { Contact } from "@/components/contact";
import { Guestbook } from "@/components/guestbook";
import { Reveal } from "@/components/reveal";

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-24">
      <Reveal>
        <p className="font-mono-accent text-xs uppercase tracking-widest text-[#8a8a8a]">
          Contact
        </p>
        <h1 className="text-metallic mt-2 font-display text-4xl font-bold">
          Let&apos;s Work Together
        </h1>
        <div className="mt-3 h-1 w-16 rounded-full bg-[linear-gradient(90deg,_#ffffff,_#8a8a8a)]" />
        <p className="mt-4 text-[#8a8a8a]">
          Tell me about your project, or leave a message in the guestbook
          below.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-10 sm:grid-cols-2">
        <Reveal direction="left">
          <h2 className="font-display text-lg font-semibold text-[#e5e5e5]">
            Get in Touch
          </h2>
          <p className="mt-1 text-sm text-[#8a8a8a]">
            Feel free to reach out if you want to collaborate, discuss
            ideas, or simply say hello.
          </p>
          <div className="mt-6">
            <Contact />
          </div>
        </Reveal>

        <Reveal direction="right">
          <h2 className="font-display text-lg font-semibold text-[#e5e5e5]">
            Guestbook
          </h2>
          <p className="mt-1 text-sm text-[#8a8a8a]">
            Leave your thoughts here for other visitors to see.
          </p>
          <div className="mt-6">
            <Guestbook />
          </div>
        </Reveal>
      </div>
    </section>
  );
}