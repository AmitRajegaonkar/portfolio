import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Stats } from "@/components/stats";
import { Experience } from "@/components/experience";
import { Skills } from "@/components/skills";
import { About } from "@/components/about";
import { BeyondCode } from "@/components/beyond-code";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { projects } from "@/lib/projects";
import { Button } from "@/components/ui/button";
import { PlaceholderImage } from "@/components/placeholder-image";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />

        {/* Section 4 — Projects */}
        <section id="work" className="container scroll-mt-20 py-24 md:py-32">
          <Reveal>
            <p className="font-mono text-sm text-accent">{"// selected work"}</p>
            <h2 className="mt-3 max-w-2xl font-heading text-4xl font-bold tracking-tight md:text-5xl">
              Things I&apos;ve actually built.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[projects[0], projects[2]].map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
          </div>

          <div className="relative mt-6">
            <div className="grid grid-cols-2 gap-3 overflow-hidden [mask-image:linear-gradient(to_bottom,black_35%,transparent_100%)] md:gap-6">
              {[projects[3], projects[1]].map((project) => (
                <a key={project.slug} href={`/projects/${project.slug}`} className="project-card overflow-hidden rounded-lg border border-border bg-card focus-visible:-outline-offset-4">
                  <h3 className="px-3 py-3 font-heading text-sm font-semibold md:px-6 md:text-xl">{project.title}</h3>
                  <PlaceholderImage src={project.images[0]} alt={project.imageDescriptions?.[0] ?? project.title} sizes="(min-width: 1200px) 564px, calc(50vw - 30px)" className="h-24 rounded-none border-0 md:h-48 [&_img]:object-top" />
                </a>
              ))}
            </div>
            <div className="relative -mt-6 flex justify-center">
              <Button asChild size="lg">
                <a href="/projects">View all {projects.length} projects <ArrowRight className="h-4 w-4" /></a>
              </Button>
            </div>
          </div>

          <Reveal className="mt-16 border-t border-border pt-8">
            <h3 className="font-mono text-sm uppercase tracking-wider text-accent">
              Currently exploring
            </h3>
            <div className="mt-6 grid gap-8 text-sm leading-relaxed text-muted-foreground md:grid-cols-2">
              <div>
                <p className="font-mono text-xs">01 / Planned</p>
                <h4 className="my-2 font-heading text-xl text-foreground">Bloky MCP integration</h4>
                <p>I plan to expose the companion app’s device settings as MCP tools so an assistant could inspect and update supported configurations from a prompt.</p>
              </div>
              <div>
                <p className="font-mono text-xs">02 / Planned</p>
                <h4 className="my-2 font-heading text-xl text-foreground">LifeLog memory search</h4>
                <p>I plan to transcribe saved videos locally, then use a RAG pipeline to answer questions about past experiences with links back to the original clips. This is not implemented yet.</p>
              </div>
              <div>
                <p className="font-mono text-xs">03 / Concept</p>
                <h4 className="my-2 font-heading text-xl text-foreground">Telegram AI agent gateway</h4>
                <p>I’m exploring how a single Telegram chat could securely route requests to agents running locally, in the cloud or inside an IDE.</p>
              </div>
              <div>
                <p className="font-mono text-xs">04 / Concept</p>
                <h4 className="my-2 font-heading text-xl text-foreground">Short notes</h4>
                <p>I’m thinking of adding a space to this portfolio for bite-sized thoughts, lessons and things I’m learning as I build.</p>
              </div>
            </div>
          </Reveal>
        </section>

        <Experience />
        <Skills />
        <About />
        <BeyondCode />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
