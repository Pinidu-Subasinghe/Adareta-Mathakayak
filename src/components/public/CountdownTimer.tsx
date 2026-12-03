"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isLive: boolean;
}

function computeTimeLeft(targetMs: number): TimeLeft {
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isLive: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isLive: false };
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export function CountdownTimer({ targetIso }: { targetIso: string }) {
  const targetMs = new Date(targetIso).getTime();
  const [mounted, setMounted] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isLive: false,
  });

  useEffect(() => {
    setMounted(true);
    setTimeLeft(computeTimeLeft(targetMs));
    const timer = setInterval(() => {
      setTimeLeft(computeTimeLeft(targetMs));
    }, 1000);
    return () => clearInterval(timer);
  }, [targetMs]);

  if (!mounted) {
    return (
      <div className="grid grid-cols-4 gap-3 sm:gap-5">
        {["Days", "Hours", "Minutes", "Seconds"].map((label) => (
          <div
            key={label}
            className="rounded-3xl border border-white/20 bg-white/10 px-3 py-5 text-center backdrop-blur-md sm:px-6 sm:py-7"
          >
            <span className="font-display block text-3xl font-semibold text-[#fff5e1] sm:text-5xl">
              --
            </span>
            <span className="mt-1.5 block text-[10px] tracking-[0.22em] text-[#f9c6da] uppercase sm:text-xs">
              {label}
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (timeLeft.isLive) {
    return (
      <div className="rounded-3xl border border-[#f9a8d4]/35 bg-white/10 px-6 py-8 text-center backdrop-blur-md">
        <Heart className="animate-pulse-soft mx-auto h-7 w-7 fill-[#f9a8d4] text-[#f9a8d4]" />
        <p className="font-display mt-2 text-3xl font-semibold text-[#fff5e1]">
          The Concert Is Live Tonight!
        </p>
        <p className="mt-1 text-sm text-[#fbd5e5]">
          See you at the venue for an unforgettable romantic musical evening.
        </p>
      </div>
    );
  }

  const units = [
    { label: "Days", value: String(timeLeft.days) },
    { label: "Hours", value: pad(timeLeft.hours) },
    { label: "Minutes", value: pad(timeLeft.minutes) },
    { label: "Seconds", value: pad(timeLeft.seconds) },
  ];

  return (
    <div className="grid grid-cols-4 gap-3 sm:gap-5">
      {units.map((u) => (
        <div
          key={u.label}
          className="group relative overflow-hidden rounded-3xl border border-[#f9c6da]/25 bg-white/10 px-3 py-5 text-center shadow-lg shadow-[#2a0411]/25 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-[#f9c6da]/50 hover:bg-white/15 sm:px-6 sm:py-7"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 left-1/2 h-20 w-24 -translate-x-1/2 rounded-full bg-[#f9a8d4]/25 blur-2xl transition group-hover:bg-[#f9a8d4]/40"
          />
          <span className="font-display relative block text-3xl font-semibold tabular-nums text-[#fff6e5] sm:text-5xl md:text-6xl">
            {u.value}
          </span>
          <span className="relative mt-1.5 block text-[10px] font-medium tracking-[0.22em] text-[#f9c6da] uppercase sm:text-xs">
            {u.label}
          </span>
        </div>
      ))}
    </div>
  );
}
