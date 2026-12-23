import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/reveal";

interface Role {
  company: string;
  location: string;
  title: string;
  period: string;
  current?: boolean;
  points: string[];
  stack?: string[];
}

const roles: Role[] = [
  {
    company: "Amarklab",
    location: "Mumbai",
    title: "Product Engineer & Founder",
    period: "Jun 2025 — Present",
    current: true,
    points: [
      "Designed Bloky’s circuit board, wrote its firmware and built the desktop app that switches shortcuts as you move between applications.",
      "Prototyped and manufactured the keypads, then fulfilled 30+ paid orders to earn Amarklab’s first revenue.",
    ],
    stack: ["Product Management", "Product Development", "Marketing & Sales", "Operations & Manufacturing"],
  },
  {
    company: "Pantech.AI",
    location: "Remote",
    title: "AI Software Engineer Intern",
    period: "Jul 2026 — Oct 2026",
    points: [
      "Built a Q&A assistant with LangChain and FastAPI so developers could ask questions about technical documentation.",
      "Developed Python APIs for web apps powered by language models and packaged the apps with Docker.",
    ],
    stack: ["Python", "FastAPI", "LangChain", "Docker"],
  },
  {
    company: "Madhya Pradesh Police · Project",
    location: "Bhopal",
    title: "Embedded System Developer",
    period: "Dec 2024 — Mar 2025",
    points: [
      "Connected a Raspberry Pi to backend services and database records for a face recognition prototype built with Python and OpenCV.",
      "Worked with the backend engineer to test the full identity check and demonstrate it live to police officials.",
    ],
    stack: ["Python", "OpenCV", "Raspberry Pi"],
  },
  {
    company: "Vishwaniketan Institute · Project",
    location: "Khopoli",
    title: "IoT Developer",
    period: "Feb 2024 — Nov 2024",
    points: [
      "Built a Python backend that records RFID scans in SQL and updates the attendance dashboard in real time through REST APIs.",
      "Connected ESP32 readers at 3+ entry points over MQTT. The system handled 60+ student tags and cut manual attendance tracking by about 80%.",
    ],
    stack: ["Python", "SQL", "REST APIs", "MQTT", "ESP32", "RFID"],
  },
];

export function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-border bg-[#070707] scroll-mt-20"
    >
      <div className="container py-24 md:py-32">
        <Reveal>
          <p className="font-mono text-sm text-accent">{"// experience"}</p>
          <h2 className="mt-3 max-w-2xl font-heading text-4xl font-bold tracking-tight md:text-5xl">
            Where I&apos;ve worked.
          </h2>
        </Reveal>

        {/* Branch / timeline */}
        <div className="relative mt-14 pl-8 sm:pl-10">
          {/* The vertical branch line */}
          <span
            aria-hidden
            className="absolute left-[7px] top-2 bottom-2 w-px bg-border sm:left-[9px]"
          />

          <ol className="space-y-12">
            {roles.map((role, i) => (
              <Reveal as="li" key={role.company} delay={i * 0.08}>
                <div className="relative">
                  {/* Node on the branch */}
                  <span
                    aria-hidden
                    className={[
                      "absolute top-1.5 flex h-4 w-4 items-center justify-center rounded-full border",
                      "-left-8 sm:-left-10",
                      role.current
                        ? "border-accent bg-accent"
                        : "border-border bg-background",
                    ].join(" ")}
                  >
                    {role.current ? (
                      <span className="absolute h-4 w-4 animate-ping rounded-full bg-accent/60" />
                    ) : (
                      <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground" />
                    )}
                  </span>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-mono text-xs text-muted-foreground">
                      {role.period}
                    </span>
                    {role.current ? (
                      <span className="rounded-sm border border-accent/40 bg-accent/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">
                        Now
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-2 font-heading text-xl sm:text-2xl font-semibold tracking-tight">
                    {role.title}
                  </h3>
                  <p className="mt-1 font-mono text-sm text-accent">
                    {role.company}
                    <span className="text-muted-foreground">
                      {" · "}
                      {role.location}
                    </span>
                  </p>

                  <ul className="mt-4 space-y-2">
                    {role.points.map((p) => (
                      <li
                        key={p}
                        className="flex gap-2 text-sm leading-relaxed text-muted-foreground"
                      >
                        <span className="mt-1 text-accent">{"→"}</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>

                  {role.stack ? (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {role.stack.map((s) => (
                        <Badge key={s}>{s}</Badge>
                      ))}
                    </div>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
