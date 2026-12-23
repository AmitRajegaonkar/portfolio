"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

interface Stat {
  value: string;
  label: string;
  // numeric target for count-up; null = render value as-is (e.g. "SIH 2024")
  target: number | null;
  prefix?: string;
  suffix?: string;
}

const stats: Stat[] = [
  { value: "30+", label: "Paid Orders Fulfilled", target: 30, suffix: "+" },
  { value: "126K+", label: "Total Content Views", target: 126, suffix: "K+" },
  { value: "2024", label: "Smart India Hackathon National Winner", target: null },
];

function CountUp({
  target,
  prefix = "",
  suffix = "",
  play,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  play: boolean;
}) {
  const [val, setVal] = useState(target);

  useEffect(() => {
    if (!play) return;
    const controls = animate(0, target, {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [play, target]);

  return (
    <span>
      {prefix}
      {play ? val : target}
      {suffix}
    </span>
  );
}

export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="border-y border-border bg-[#070707]">
      <div ref={ref} className="container py-12">
        <div className="grid gap-4 sm:grid-cols-3">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.32,
                delay: i * 0.045,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Card className="h-full bg-card/60">
                <CardContent className="flex flex-col gap-1 p-6">
                  <span className="font-heading text-4xl font-bold text-accent md:text-5xl">
                    {s.target !== null ? (
                      <CountUp
                        target={s.target}
                        suffix={s.suffix}
                        prefix={s.prefix}
                        play={inView && !reduceMotion}
                      />
                    ) : (
                      s.value
                    )}
                  </span>
                  <span className="mt-1 font-mono text-sm font-medium uppercase tracking-wider text-foreground/80 sm:text-base">
                    {s.label}
                  </span>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
