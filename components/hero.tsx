import Image from "next/image";
import { FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen min-h-[100svh] items-center overflow-hidden"
    >
      {/* Grid background pattern */}
      <div className="pointer-events-none absolute inset-0 grid-bg grid-bg-fade" />

      <div className="container relative grid items-center gap-10 pb-16 pt-24 sm:pt-28 md:grid-cols-[minmax(0,1fr)_30%] md:gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-16">
        <div className="hero-copy max-w-3xl">
          <p
            className="mb-4 sm:mb-6 font-mono text-sm uppercase tracking-wider text-accent"
          >
            Amit Rajegaonkar
          </p>

          <h1
            className="font-heading text-[clamp(1.75rem,8vw,2.5rem)] font-extrabold leading-[1.06] tracking-tight [text-wrap:balance] uppercase sm:text-4xl lg:text-5xl xl:text-[3.5rem]"
          >
            AI software<br />
            engineer<br />
            who <span className="text-accent">ships.</span>
          </h1>

          <div className="mt-5 sm:mt-8 max-w-2xl">
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              I build practical software, from local-first voice tools and Python
              backends to applications that bring AI into everyday workflows. I also
              founded Amarklab, where I shipped Bloky to 30+ paid orders.
            </p>
          </div>

          <div
            className="mt-6 sm:mt-8 flex flex-wrap gap-2 lg:gap-3 [&_a]:px-3 lg:[&_a]:px-5 [&_a]:text-sm max-sm:[&_a]:w-full"
          >
            <Button asChild size="lg">
              <a href="#work">View My Work</a>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <a href="/Amit_Rajegaonkar_Resume.pdf" download="Amit_Rajegaonkar_Resume.pdf">
                <FileText className="h-4 w-4" />
                Download Resume
              </a>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <a href="#contact">Let&apos;s Talk</a>
            </Button>
          </div>
        </div>

        {/* Portrait */}
        <div
          className="hero-portrait relative mx-auto w-full max-w-[300px] md:mx-0 md:max-w-none"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-border bg-[#0d0d0d]">
            <Image
              src="/imgs/amit.jpeg"
              alt="Amit Rajegaonkar"
              fill
              priority
              sizes="(min-width: 1024px) 360px, (min-width: 768px) 30vw, 300px"
              className="object-cover"
            />
            {/* subtle accent frame accent */}
            <div className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-inset ring-accent/10" />
          </div>
        </div>
      </div>
    </section>
  );
}
