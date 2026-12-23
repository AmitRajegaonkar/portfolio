"use client";

import { useEffect, useRef, useState } from "react";

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const element = dot.current;
    if (!element) return;
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let x = 0;
    let y = 0;
    const draw = () => {
      frame = 0;
      element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      element.style.opacity = "1";
    };
    const move = (event: MouseEvent) => {
      if (!pointer.matches) return;
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      setActive(!!t.closest("a, button, [role='button']"));
    };
    // When focus shifts into an iframe (e.g. hovering a video), the window
    // blurs — hide the dot so it doesn't get stuck at the iframe boundary.
    const hide = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      element.style.opacity = "0";
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    window.addEventListener("blur", hide);
    document.documentElement.addEventListener("mouseleave", hide);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      window.removeEventListener("blur", hide);
      document.documentElement.removeEventListener("mouseleave", hide);
    };
  }, []);

  return (
    <div
      ref={dot}
      aria-hidden
      className="cursor-dot pointer-events-none fixed left-0 top-0 z-[100] hidden md:block"
      style={{ opacity: 0 }}
    >
      <div
        className="-translate-x-1/2 -translate-y-1/2 rounded-full bg-accent transition-[width,height,opacity] duration-150"
        style={{
          width: active ? 28 : 10,
          height: active ? 28 : 10,
          opacity: active ? 0.35 : 1,
        }}
      />
    </div>
  );
}
