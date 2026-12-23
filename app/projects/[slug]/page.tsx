import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ProjectMedia } from "@/components/project-media";
import { Reveal } from "@/components/reveal";
import { Footer } from "@/components/footer";
import { projects, getProject } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const project = getProject(params.slug);
  if (!project) return { title: "Project not found" };
  const title = `${project.title} — Amit Rajegaonkar`;
  const description = project.description;
  const images = [project.images[0]];
  return {
    title,
    description,
    openGraph: { title, description, images, url: `/projects/${project.slug}`, type: "article" },
    twitter: { title, description, images, card: "summary_large_image" },
  };
}

export default function ProjectPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = getProject(params.slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const previous = projects[(index + projects.length - 1) % projects.length];
  const next = projects[(index + 1) % projects.length];

  const meta = [
    { label: "Status", value: project.status },
    { label: "Timeline", value: project.timeline },
    { label: "My Role", value: project.role },
  ];

  return (
    <>
      <main className="container max-w-5xl py-12 md:py-20">
        {/* Back button */}
        <Button asChild variant="ghost" size="sm">
          <a href="/projects">
            <ArrowLeft className="h-4 w-4" />
            All projects
          </a>
        </Button>

        {/* Hero block */}
        <div className="mt-10">
          <p className="font-mono text-sm text-muted-foreground">
            {"// "}
            {project.slug}
          </p>
          <h1 className="mt-3 font-heading text-[clamp(1.375rem,6.6vw,2.25rem)] font-extrabold leading-tight tracking-tight md:text-5xl lg:text-6xl">
            {project.title}
          </h1>
          <p className="mt-4 font-mono text-base text-accent md:text-lg">
            {project.outcome}
          </p>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {project.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <Badge key={s} variant="accent">
                {s}
              </Badge>
            ))}
          </div>
        </div>

        {/* Image gallery + demo videos (click to zoom into focus) */}
        <div className="mt-12">
          <ProjectMedia
            images={project.images}
            descriptions={project.imageDescriptions}
            containImages={!!project.screenshotLayout}
            videos={project.videos}
            title={project.title}
          />
        </div>

        {/* Two column content */}
        <div className="mt-16 grid gap-12 md:grid-cols-[minmax(0,1fr)_260px] lg:grid-cols-[1fr_320px] md:gap-12">
          <Reveal className="space-y-10">
            <div>
              <h2 className="font-mono text-sm uppercase tracking-wider text-accent">
                The Problem
              </h2>
              <Paragraphs text={project.problem} />
            </div>

            <div>
              <h2 className="font-mono text-sm uppercase tracking-wider text-accent">
                {project.slug === "mp-police" ? "My contribution" : "What I Built"}
              </h2>
              <Paragraphs text={project.whatIBuilt} />
            </div>

            {project.architecture && (
              <div>
                <h2 className="font-mono text-sm uppercase tracking-wider text-accent">
                  Architecture &amp; privacy
                </h2>
                <Paragraphs text={project.architecture} />
              </div>
            )}

            <div>
              <h2 className="font-mono text-sm uppercase tracking-wider text-accent">
                What I Learned / What Broke
              </h2>
              <Paragraphs text={project.whatILearned} />
            </div>
          </Reveal>

          {/* Metadata card */}
          <Reveal>
            <Card className="md:sticky md:top-24">
              <CardContent className="p-6">
                <div className="space-y-5">
                  {meta.map((m) => (
                    <div key={m.label}>
                      <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                        {m.label}
                      </p>
                      <p className="mt-1 text-sm font-medium text-foreground">
                        {m.value}
                      </p>
                    </div>
                  ))}

                  {project.github && (
                    <a href={project.github} className="block font-mono text-sm text-accent hover:underline">
                      {project.github.includes("github.com") ? "View source on GitHub" : "Visit product site"} ↗
                    </a>
                  )}
                  <Separator />

                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                      Stack
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {project.stack.map((s) => (
                        <li
                          key={s}
                          className="flex items-center gap-2 font-mono text-sm text-muted-foreground"
                        >
                          <span className="text-accent">{"→"}</span>
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>

        <nav aria-label="Project navigation" className="mt-20 grid gap-4 sm:grid-cols-2">
          {[previous, next].map((item, i) => {
            const Arrow = i === 0 ? ArrowLeft : ArrowRight;
            return (
              <a key={item.slug} href={`/projects/${item.slug}`} className="group">
                <Card className="h-full p-6 transition-colors group-hover:border-accent/60">
                  <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                    <Arrow className="h-4 w-4" />
                    {i === 0 ? "Previous" : "Next"} project
                  </span>
                  <p className="mt-2 font-heading text-xl font-semibold">{item.title}</p>
                </Card>
              </a>
            );
          })}
        </nav>
      </main>
      <Footer />
    </>
  );
}

// Renders text into one paragraph per blank-line-separated block.
function Paragraphs({ text }: { text: string }) {
  const blocks = text.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  return (
    <div className="mt-3 space-y-3">
      {blocks.map((b, i) => (
        <p key={i} className="text-base leading-relaxed text-muted-foreground">
          {b}
        </p>
      ))}
    </div>
  );
}
