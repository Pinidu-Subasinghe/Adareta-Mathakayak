"use client";

import { useEffect, useState } from "react";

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
            className="glass-panel rounded-2xl px-3 py-5 text-center sm:px-6 sm:py-6"
          >
            <span className="font-display block text-3xl font-semibold text-[#f8e5b8] sm:text-5xl">
              --
            </span>
            <span className="mt-1 block text-[10px] tracking-[0.2em] text-[#a69ea9] uppercase sm:text-xs">
              {label}
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (timeLeft.isLive) {
    return (
      <div className="glass-panel rounded-2xl px-6 py-6 text-center">
        <p className="font-display text-3xl font-semibold text-[#f8e5b8]">
          The Concert Is Live!
        </p>
        <p className="mt-1 text-sm text-[#d2c8d5]">
          See you at the venue for an unforgettable evening.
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
          className="glass-panel rounded-2xl px-3 py-5 text-center sm:px-6 sm:py-6"
        >
          <span className="font-display block text-3xl font-semibold tabular-nums text-[#f8e5b8] sm:text-5xl">
            {u.value}
          </span>
          <span className="mt-1 block text-[10px] tracking-[0.2em] text-[#a69ea9] uppercase sm:text-xs">
            {u.label}
          </span>
        </div>
      ))}
    </div>
  );
}
