"use client";

import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const links = [
  { label: "Projects", href: "work" },
  { label: "Experience", href: "experience" },
  { label: "Technical Skills", href: "skills" },
  { label: "About", href: "about" },
  { label: "Beyond Code", href: "beyond" },
  { label: "Contact", href: "contact" },
];

export function Navbar() {
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = links.map(({ href }) => document.getElementById(href));
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const marker = Math.max(100, window.innerHeight * 0.25);
      let current = "";
      for (const section of sections) {
        if (section && section.getBoundingClientRect().top <= marker) current = section.id;
      }
      setActive(atBottom ? "contact" : current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "border-b border-border bg-background/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="container flex h-16 items-center justify-between">
        <a
          href="#top"
          className="font-mono text-sm font-bold text-accent"
        >
          {"// amitbuilds.works"}
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              aria-current={active === l.href ? "location" : undefined}
              href={`#${l.href}`}
              className={cn(
                "nav-link relative rounded-sm px-2 lg:px-4 py-2 font-mono text-sm transition-colors hover:text-accent",
                active === l.href ? "text-accent" : "text-muted-foreground"
              )}
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Mobile nav */}
        <div className="lg:hidden">
          <Sheet>
            <SheetTrigger
              aria-label="Open menu"
              className="flex h-10 w-10 items-center justify-center rounded-sm border border-border text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <Menu className="h-5 w-5" />
            </SheetTrigger>
            <SheetContent aria-describedby={undefined} side="right" className="w-72 overflow-y-auto">
              <SheetTitle>{"// navigation"}</SheetTitle>
              <nav className="mt-10 flex flex-col gap-1">
                {links.map((l) => (
                  <SheetClose asChild key={l.href}>
                    <a
                      href={`#${l.href}`}
                      aria-current={active === l.href ? "location" : undefined}
                      className="rounded-sm px-2 py-3 font-heading text-2xl font-semibold text-foreground transition-colors hover:text-accent aria-[current=location]:text-accent"
                    >
                      {l.label}
                    </a>
                  </SheetClose>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
