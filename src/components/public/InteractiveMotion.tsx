"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Progressive-enhancement scroll reveal:
 * Always visible in SSR HTML (never leaves sections blank if JS is slow or blocked).
 * Gently animates in as elements enter the viewport once hydrated.
 */
export function RevealSection({
  children,
  className,
  delayMs = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [state, setState] = useState<"idle" | "hidden" | "shown">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      setState("shown");
      return;
    }

    setState("hidden");

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setState("shown");
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px 40px 0px" }
    );

    observer.observe(el);

    const fallbackTimer = window.setTimeout(() => setState("shown"), 1800);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <div
      ref={ref}
      style={state !== "idle" ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={cn(
        "transition-all duration-700 ease-out",
        state === "hidden"
          ? "translate-y-5 opacity-0"
          : "translate-y-0 opacity-100",
        className
      )}
    >
      {children}
    </div>
  );
}

export function InteractiveCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [transform, setTransform] = useState<string>("");
  const [glowPos, setGlowPos] = useState<{ x: number; y: number } | null>(null);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width - 0.5;
    const py = y / rect.height - 0.5;

    setTransform(
      `perspective(900px) rotateX(${(-py * 4).toFixed(2)}deg) rotateY(${(px * 4).toFixed(2)}deg) translateY(-4px)`
    );
    setGlowPos({ x, y });
  }

  function handleMouseLeave() {
    setTransform(
      "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)"
    );
    setGlowPos(null);
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={transform ? { transform } : undefined}
      className={cn(
        "relative overflow-hidden transition-transform duration-300 ease-out",
        className
      )}
    >
      {/* Dedicated hover sheen overlay so the card's own background gradient is NEVER overwritten */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: glowPos ? 1 : 0,
          background: glowPos
            ? `radial-gradient(280px circle at ${glowPos.x}px ${glowPos.y}px, rgba(255, 228, 240, 0.16), transparent 70%)`
            : undefined,
        }}
      />
      {children}
    </div>
  );
}
