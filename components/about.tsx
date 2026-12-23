import { Reveal } from "@/components/reveal";

export function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-border bg-[#070707]">
      <Reveal className="container grid gap-5 py-14 md:grid-cols-[30%_1fr] md:py-20">
        <h2 className="font-mono text-sm text-accent">{"// about · TL;DR"}</h2>
        <div className="max-w-2xl space-y-2 text-base leading-relaxed text-muted-foreground md:text-lg">
          <p>
            I build software, explore applied AI, and create products that solve real problems. I also run Amarklab, where I work across software, hardware design, prototyping — taking ideas from the first line of code to products in people&apos;s hands.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
