import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/project-card";
import { Footer } from "@/components/footer";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "All projects — Amit Rajegaonkar",
  description: "Explore my software, applied AI and backend projects.",
};

export default function ProjectsPage() {
  return (
    <>
      <main className="container min-h-screen py-12 md:py-20">
        <Button asChild variant="ghost" size="sm">
          <a href="/#work"><ArrowLeft className="h-4 w-4" /> Back to home</a>
        </Button>
        <h1 className="mt-10 font-heading text-4xl font-bold tracking-tight md:text-5xl">All projects</h1>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
