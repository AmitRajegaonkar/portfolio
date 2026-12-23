import { Reveal } from "@/components/reveal";

const groups = [
  ["Backend & data", "FastAPI, REST APIs, SQLAlchemy, PostgreSQL, SQLite, MQTT"],
  ["Applied AI", "LLM integration, RAG, LangChain, Whisper, OpenCV, llama.cpp"],
  ["Languages", "Python, TypeScript, JavaScript, SQL"],
  ["System design & tools", "API design, backend integration, Docker, Pytest, Git, GitHub"],
  ["Desktop & hardware", "Electron, React, PySide6, ESP32, RP2040, Raspberry Pi, KiCad, 3D printing"],
];

export function Skills() {
  return (
    <section id="skills" className="container scroll-mt-20 py-24 md:py-32">
      <Reveal>
        <h2 className="font-heading text-4xl font-bold tracking-tight md:text-5xl">
          Technical Skills
        </h2>
        <dl className="mt-10 divide-y divide-border border-y border-border">
          {groups.map(([title, skills], index) => (
            <div key={title} className="grid gap-3 py-5 md:grid-cols-[30%_1fr]">
              <dt className={index < 2 ? "font-heading text-xl text-accent" : "font-mono text-sm"}>
                {title}
              </dt>
              <dd className="leading-7 text-muted-foreground">{skills}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
