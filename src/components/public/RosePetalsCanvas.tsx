"use client";

import { useEffect, useRef } from "react";

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  rotSpeed: number;
  flip: number;
  flipSpeed: number;
  swayPhase: number;
  swaySpeed: number;
  swayAmp: number;
  opacity: number;
  colorStart: string;
  colorEnd: string;
  isBurst: boolean;
  life: number;
}

const PETAL_PALETTES: Array<[string, string]> = [
  ["#9d174d", "#5b0b29"], // Deep Velvet Rose
  ["#be185d", "#831843"], // Rich Crimson Velvet
  ["#f472b6", "#db2777"], // Romantic Rose Pink
  ["#fbcfe8", "#f472b6"], // Soft Blush Petal
  ["#fda4af", "#e11d48"], // Warm Coral Rose
  ["#ffe4ec", "#f9a8d4"], // Pearl Blush
];

function createPetal(
  width: number,
  height: number,
  options?: {
    x?: number;
    y?: number;
    isBurst?: boolean;
    startAnywhereY?: boolean;
    isMobile?: boolean;
  }
): Petal {
  const palette =
    PETAL_PALETTES[Math.floor(Math.random() * PETAL_PALETTES.length)]!;
  const isBurst = options?.isBurst ?? false;
  const isMobile = options?.isMobile ?? width < 768;
  const angle = Math.random() * Math.PI * 2;
  const burstSpeed = isBurst ? 1.8 + Math.random() * 3.4 : 0;

  return {
    x: options?.x ?? Math.random() * width,
    y:
      options?.y ??
      (options?.startAnywhereY
        ? Math.random() * height
        : -20 - Math.random() * 140),
    vx: isBurst ? Math.cos(angle) * burstSpeed : (Math.random() - 0.5) * 0.4,
    vy: isBurst
      ? Math.sin(angle) * burstSpeed - 1.4
      : isMobile
        ? 0.5 + Math.random() * 0.85
        : 0.65 + Math.random() * 1.15,
    size: isBurst
      ? 8 + Math.random() * 9
      : isMobile
        ? 7 + Math.random() * 6
        : 10 + Math.random() * 12,
    rotation: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.025,
    flip: Math.random() * Math.PI * 2,
    flipSpeed: 0.016 + Math.random() * 0.028,
    swayPhase: Math.random() * Math.PI * 2,
    swaySpeed: 0.012 + Math.random() * 0.018,
    swayAmp: isMobile ? 0.25 + Math.random() * 0.55 : 0.35 + Math.random() * 0.8,
    opacity: isBurst
      ? 0.92
      : isMobile
        ? 0.36 + Math.random() * 0.28
        : 0.5 + Math.random() * 0.36,
    colorStart: palette[0],
    colorEnd: palette[1],
    isBurst,
    life: isBurst ? 1 : 999,
  };
}

function drawRosePetal(ctx: CanvasRenderingContext2D, p: Petal) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotation);

  const flipScale = 0.38 + Math.abs(Math.cos(p.flip)) * 0.62;
  ctx.scale(1, flipScale);
  ctx.globalAlpha = Math.max(0, p.opacity * (p.isBurst ? p.life : 1));

  const s = p.size;
  const grad = ctx.createRadialGradient(-s * 0.2, -s * 0.25, s * 0.05, 0, 0, s);
  grad.addColorStop(0, p.colorStart);
  grad.addColorStop(1, p.colorEnd);

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.85);
  ctx.bezierCurveTo(
    -s * 0.95,
    s * 0.45,
    -s * 1.05,
    -s * 0.65,
    -s * 0.22,
    -s * 0.82
  );
  ctx.quadraticCurveTo(0, -s * 0.62, s * 0.22, -s * 0.82);
  ctx.bezierCurveTo(s * 1.05, -s * 0.65, s * 0.95, s * 0.45, 0, s * 0.85);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "rgba(255, 240, 246, 0.35)";
  ctx.lineWidth = 0.7;
  ctx.stroke();

  ctx.restore();
}

export function RosePetalsCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const petalsRef = useRef<Petal[]>([]);
  const mouseRef = useRef({ x: -9999, y: -9999, vx: 0, vy: 0 });

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let isDesktopPointer =
      window.matchMedia("(pointer: fine)").matches && width >= 768;

    const getTargetCount = () => {
      if (width < 768) return prefersReduced ? 8 : 12;
      return prefersReduced ? 10 : 15;
    };

    const syncPetalCount = () => {
      const target = getTargetCount();
      const isMobile = width < 768;
      const ambient = petalsRef.current.filter((p) => !p.isBurst);
      const bursts = isDesktopPointer
        ? petalsRef.current.filter((p) => p.isBurst)
        : [];

      if (ambient.length < target) {
        for (let i = ambient.length; i < target; i++) {
          ambient.push(
            createPetal(width, height, { startAnywhereY: true, isMobile })
          );
        }
      } else if (ambient.length > target) {
        ambient.length = target;
      }

      petalsRef.current = [...ambient, ...bursts];
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      isDesktopPointer =
        window.matchMedia("(pointer: fine)").matches && width >= 768;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      syncPetalCount();
    };

    resize();
    window.addEventListener("resize", resize);

    const onPointerMove = (e: PointerEvent) => {
      if (!isDesktopPointer || e.pointerType !== "mouse") return;
      mouseRef.current.vx = (e.clientX - mouseRef.current.x) * 0.12;
      mouseRef.current.vy = (e.clientY - mouseRef.current.y) * 0.12;
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    // Click petal spray enabled ONLY on laptop/desktop mouse — disabled on phone/touch
    const onClick = (e: MouseEvent) => {
      if (!isDesktopPointer) return;
      for (let i = 0; i < 7; i++) {
        petalsRef.current.push(
          createPetal(width, height, {
            x: e.clientX,
            y: e.clientY,
            isBurst: true,
            isMobile: false,
          })
        );
      }
      const target = getTargetCount();
      if (petalsRef.current.length > 110) {
        petalsRef.current.splice(target, petalsRef.current.length - 110);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("click", onClick);

    const speedFactor = prefersReduced ? 0.45 : 1;

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      const list = petalsRef.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i]!;
        p.swayPhase += p.swaySpeed * speedFactor;
        p.rotation += p.rotSpeed * speedFactor;
        p.flip += p.flipSpeed * speedFactor;

        if (isDesktopPointer) {
          const dx = p.x - mouseRef.current.x;
          const dy = p.y - mouseRef.current.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 15000 && distSq > 1) {
            const force = (1 - Math.sqrt(distSq) / 122) * 0.55;
            p.vx +=
              (dx / Math.sqrt(distSq)) * force + mouseRef.current.vx * 0.04;
            p.vy += (dy / Math.sqrt(distSq)) * force * 0.6;
          }
        }

        if (p.isBurst) {
          p.vy += 0.045;
          p.vx *= 0.985;
          p.life -= 0.0065;
        } else {
          p.vx *= 0.96;
          p.vy = Math.min(2.0, Math.max(0.45, p.vy * 0.99 + 0.01));
        }

        p.x += (p.vx + Math.sin(p.swayPhase) * p.swayAmp) * speedFactor;
        p.y += p.vy * speedFactor;

        drawRosePetal(ctx, p);

        if (p.isBurst) {
          if (p.life <= 0 || p.y > height + 60) {
            list.splice(i, 1);
          }
        } else {
          if (p.y > height + 30) {
            p.y = -25;
            p.x = Math.random() * width;
          }
          if (p.x < -40) p.x = width + 30;
          if (p.x > width + 40) p.x = -30;
        }
      }

      animationId = window.requestAnimationFrame(tick);
    };

    animationId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30"
    />
  );
}
