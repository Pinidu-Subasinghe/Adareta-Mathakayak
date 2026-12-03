"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, Music2, X } from "lucide-react";
import { ADARETA_MATHAKAYAK_ISI } from "@/lib/isi-indee";

interface NavLinkItem {
  href: string;
  label: string;
}

interface PublicNavbarProps {
  concertTitle: string;
  useSinhalaIsiTitle: boolean;
  links: NavLinkItem[];
  ticketsUrl: string;
  isExternalTicketsUrl: boolean;
  ticketsButtonLabel: string;
}

export function PublicNavbar({
  concertTitle,
  useSinhalaIsiTitle,
  links,
  ticketsUrl,
  isExternalTicketsUrl,
  ticketsButtonLabel,
}: PublicNavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#9d174d]/10 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6 sm:py-3.5">
        {/* Brand */}
        <a
          href="#hero"
          onClick={() => setMenuOpen(false)}
          className="flex min-w-0 items-center gap-2.5 sm:gap-3"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#be185d]/25 bg-gradient-to-br from-[#fff0f6] to-[#fce1ec] text-[#7c1438] shadow-sm sm:h-10 sm:w-10">
            <Music2 className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            {useSinhalaIsiTitle ? (
              <>
                <span className="sr-only">{concertTitle}</span>
                <span
                  aria-hidden="true"
                  className="sinhala-gold-title block truncate py-0.5 text-xl leading-none sm:text-2xl"
                >
                  {ADARETA_MATHAKAYAK_ISI}
                </span>
                <span className="mt-0.5 block truncate text-[8px] font-semibold tracking-[0.2em] text-[#8d4360] uppercase sm:text-[9px] sm:tracking-[0.26em]">
                  Adareta Mathakayak · Live
                </span>
              </>
            ) : (
              <>
                <span className="font-display block truncate text-lg font-semibold tracking-wide text-[#5e0d29] sm:text-xl">
                  {concertTitle}
                </span>
                <span className="block truncate text-[9px] tracking-[0.22em] text-[#8d4360] uppercase sm:text-[10px]">
                  Live in Concert
                </span>
              </>
            )}
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 text-sm font-medium text-[#64253d] lg:flex lg:gap-7">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap transition hover:text-[#be185d]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={ticketsUrl}
            target={isExternalTicketsUrl ? "_blank" : undefined}
            rel={isExternalTicketsUrl ? "noopener noreferrer" : undefined}
            className="velvet-button inline-flex shrink-0 items-center justify-center gap-1 rounded-full px-3.5 py-2 text-[11px] font-semibold tracking-wide whitespace-nowrap text-white uppercase transition active:scale-95 sm:px-5 sm:py-2.5 sm:text-xs sm:tracking-wider"
          >
            <span>Buy Tickets</span>
            {isExternalTicketsUrl && (
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            )}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#9d174d]/20 bg-[#fff2f7] text-[#6b1031] transition hover:bg-[#fce3ed] lg:hidden"
          >
            {menuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {menuOpen && (
        <div className="border-t border-[#9d174d]/10 bg-white/95 px-4 py-4 shadow-lg backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#520b23] transition hover:bg-[#fdf0f5] hover:text-[#be185d]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={ticketsUrl}
            target={isExternalTicketsUrl ? "_blank" : undefined}
            rel={isExternalTicketsUrl ? "noopener noreferrer" : undefined}
            onClick={() => setMenuOpen(false)}
            className="velvet-button mt-3 flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-center text-xs leading-snug font-semibold tracking-wide whitespace-normal text-white uppercase"
          >
            <span className="break-words">{ticketsButtonLabel}</span>
            {isExternalTicketsUrl && (
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            )}
          </a>
        </div>
      )}
    </header>
  );
}
