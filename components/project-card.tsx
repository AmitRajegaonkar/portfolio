import { ArrowRight, Github, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PlaceholderImage } from "@/components/placeholder-image";
import type { Project } from "@/lib/projects";

export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const num = String(index + 1).padStart(2, "0");

  // Show a GitHub icon for repo links, a globe for live-site links.
  const link = project.github?.trim();
  const isRepo = !!link && /github\.com/i.test(link);
  const LinkIcon = isRepo ? Github : Globe;
  const linkLabel = isRepo
    ? `${project.title} on GitHub`
    : `${project.title} — live site`;

  return (
    // `relative` + a stretched overlay link keeps the whole card clickable
    // while letting the repo/live icon sit on top as its own separate link.
    <Card className={`project-card group relative flex h-full flex-col overflow-hidden ${project.featured ? "border-accent/40" : ""}`}>
      <PlaceholderImage
        src={project.images[0]}
        alt={project.imageDescriptions?.[0] ?? project.title}
        label={project.title}
        className={`aspect-video w-full rounded-none border-0 border-b border-border ${
          project.screenshotLayout === "dashboard" ? "[&_img]:object-top" :
          project.screenshotLayout === "landscape" ? "[&_img]:object-contain" : ""
        }`}
      />

      {/* Repo / live-site icon — sits above the stretched link (z-20) */}
      {link ? (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={linkLabel}
          title={isRepo ? "View source" : "Visit live site"}
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background/80 text-foreground backdrop-blur transition-colors hover:border-accent hover:text-accent"
        >
          <LinkIcon className="h-4 w-4" />
        </a>
      ) : null}

      <CardContent className="flex flex-1 flex-col p-6">
        <span className="font-mono text-xs text-accent">{num} / {project.featured ? "Featured" : project.status}</span>
        <h3 className="mt-2 font-heading text-xl sm:text-2xl font-semibold tracking-tight">
          {project.title}
        </h3>
        {project.featured && (
          <p className="mt-2 font-mono text-sm text-accent">{project.outcome}</p>
        )}
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <div className="mt-4 mb-6 flex flex-wrap gap-2">
          {project.stack.slice(0, 4).map((s) => (
            <Badge key={s}>{s}</Badge>
          ))}
        </div>

        <span className="mt-auto inline-flex items-center gap-1 font-mono text-sm text-foreground transition-colors group-hover:text-accent">
          View case study
          <ArrowRight className="h-4 w-4 project-arrow" />
        </span>
      </CardContent>

      {/* Stretched link: makes the entire card navigate to the detail page. */}
      <a
        href={`/projects/${project.slug}`}
        aria-label={`View ${project.title}`}
        className="absolute inset-0 z-10 focus-visible:outline-offset-[-3px]"
      />
    </Card>
  );
}
