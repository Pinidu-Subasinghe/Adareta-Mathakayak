import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  Heart,
  Mail,
  MapPin,
  Mic2,
  Phone,
  PlayCircle,
  Sparkles,
  Ticket,
} from "lucide-react";
import { CountdownTimer } from "@/components/public/CountdownTimer";
import { GalleryShowcase } from "@/components/public/GalleryShowcase";
import {
  InteractiveCard,
  RevealSection,
} from "@/components/public/InteractiveMotion";
import { PublicNavbar } from "@/components/public/PublicNavbar";
import { RosePetalsCanvas } from "@/components/public/RosePetalsCanvas";
import { ScrollProgressRibbon } from "@/components/public/ScrollProgressRibbon";
import {
  ADARETA_MATHAKAYAK_ISI,
  isDefaultConcertTitle,
} from "@/lib/isi-indee";
import { getPublicHomeData } from "@/lib/public-data";
import { resolveTicketThemes } from "@/lib/ticket-themes";
import { formatLkr } from "@/lib/utils";

export const dynamic = "force-dynamic";

function ticketStatusBadge(status: string, highlighted: boolean) {
  if (highlighted) {
    switch (status) {
      case "available":
        return {
          text: "Available",
          cls: "bg-emerald-400/20 text-emerald-200 border-emerald-300/35",
        };
      case "limited":
        return {
          text: "Limited",
          cls: "bg-amber-300/20 text-amber-100 border-amber-200/40",
        };
      case "sold_out":
        return {
          text: "Sold Out",
          cls: "bg-rose-300/20 text-rose-100 border-rose-200/40",
        };
      default:
        return {
          text: "Coming Soon",
          cls: "bg-white/15 text-[#fde2ee] border-white/25",
        };
    }
  }

  switch (status) {
    case "available":
      return {
        text: "Available",
        cls: "bg-emerald-50 text-emerald-700 border-emerald-200",
      };
    case "limited":
      return {
        text: "Limited",
        cls: "bg-amber-50 text-amber-700 border-amber-200",
      };
    case "sold_out":
      return {
        text: "Sold Out",
        cls: "bg-rose-100 text-rose-800 border-rose-200",
      };
    default:
      return {
        text: "Coming Soon",
        cls: "bg-[#fce7f3] text-[#831843] border-[#f9a8d4]",
      };
  }
}

export default async function HomePage() {
  const { config, artists, ticketPrices, mediaItems } =
    await getPublicHomeData();

  const eventDate = new Date(config.eventDateTime);
  const formattedDate = new Intl.DateTimeFormat("en-LK", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(eventDate);

  const formattedTime = new Intl.DateTimeFormat("en-LK", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(eventDate);

  const primaryTicketsUrl = config.ticketsMinistryUrl || "#tickets";
  const isExternalTicketsUrl = Boolean(config.ticketsMinistryUrl);
  const useSinhalaIsiTitle = isDefaultConcertTitle(config.concertTitle);

  const whatsappHref = config.whatsappNumber
    ? `https://wa.me/${config.whatsappNumber.replace(/[^\d]/g, "")}?text=${encodeURIComponent(
        `Hi! I would like more details about ${config.concertTitle}.`
      )}`
    : null;

  const navLinks = [
    { href: "#datetime", label: "Date & Time" },
    ...(config.showLineupSection && artists.length > 0
      ? [{ href: "#lineup", label: "Lineup" }]
      : []),
    { href: "#tickets", label: "Tickets" },
    { href: "#location", label: "Location" },
    ...(config.showGallerySection && mediaItems.length > 0
      ? [{ href: "#gallery", label: "Gallery" }]
      : []),
    { href: "#contact", label: "Contact" },
  ];

  return (
    <div className="relative min-h-screen overflow-x-clip bg-gradient-to-b from-[#fffbfd] via-[#fdf1f6] to-[#fff8fb] text-[#351120]">
      {/* Scroll Progress Shimmer & Falling Rose Petals */}
      <ScrollProgressRibbon />
      <RosePetalsCanvas />

      {/* Soft Blush & Velvet Ambient Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="animate-float-slow absolute -top-36 left-1/2 h-[420px] w-[680px] -translate-x-1/2 rounded-full bg-gradient-to-br from-[#fbcfe8]/55 via-[#fda4af]/30 to-transparent blur-[110px] sm:h-[520px] sm:w-[760px]" />
        <div className="absolute top-[38%] -right-36 h-[360px] w-[360px] rounded-full bg-[#f9a8d4]/30 blur-[120px] sm:h-[440px] sm:w-[440px]" />
        <div className="absolute bottom-10 -left-32 h-[340px] w-[340px] rounded-full bg-[#be185d]/12 blur-[120px] sm:h-[420px] sm:w-[420px]" />
      </div>

      {/* Responsive Frosted Pearl Navigation with Mobile Drawer */}
      <PublicNavbar
        concertTitle={config.concertTitle}
        useSinhalaIsiTitle={useSinhalaIsiTitle}
        links={navLinks}
        ticketsUrl={primaryTicketsUrl}
        isExternalTicketsUrl={isExternalTicketsUrl}
        ticketsButtonLabel={config.ticketsButtonLabel}
      />

      <main className="relative z-10">
        {/* ================================================================
            SECTION 1: LUMINOUS PEARL & BLUSH HERO
        ================================================================ */}
        <section
          id="hero"
          className="relative overflow-hidden px-4 pt-12 pb-16 sm:px-6 sm:pt-18 sm:pb-22 md:pt-24 md:pb-28"
        >
          <div className="mx-auto max-w-6xl text-center">
            <div className="mb-5 inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-[#be185d]/20 bg-white/85 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-[#831843] uppercase shadow-sm backdrop-blur-md sm:px-4 sm:text-xs sm:tracking-[0.2em]">
              <Heart className="animate-pulse-soft h-3.5 w-3.5 shrink-0 fill-[#db2777] text-[#db2777]" />
              <span className="break-words">{config.badgeText}</span>
            </div>

            {useSinhalaIsiTitle ? (
              <div className="mx-auto max-w-5xl">
                <h1 className="mx-auto">
                  <span className="sr-only">
                    {config.concertTitle} — ආදරේට මතකයක්
                  </span>
                  <span
                    aria-hidden="true"
                    className="sinhala-gold-title block px-1 py-2 text-[clamp(2.4rem,11.2vw,6.8rem)] leading-[1.32] sm:px-2 sm:py-3"
                  >
                    {ADARETA_MATHAKAYAK_ISI}
                  </span>
                </h1>
                <div className="mt-1 flex items-center justify-center gap-2.5 sm:gap-3">
                  <span className="h-px w-6 shrink-0 bg-gradient-to-r from-transparent to-[#be185d]/50 sm:w-10" />
                  <p className="text-[11px] font-semibold tracking-[0.26em] text-[#7c1438] uppercase sm:text-sm sm:tracking-[0.38em]">
                    Adareta Mathakayak
                  </p>
                  <span className="h-px w-6 shrink-0 bg-gradient-to-l from-transparent to-[#be185d]/50 sm:w-10" />
                </div>
              </div>
            ) : (
              <h1 className="font-display mx-auto max-w-4xl break-words bg-gradient-to-r from-[#5e0d29] via-[#9d174d] to-[#6b1031] bg-clip-text text-[clamp(2.5rem,9vw,5.5rem)] leading-[1.08] font-semibold tracking-tight text-transparent">
                {config.concertTitle}
              </h1>
            )}

            <p className="font-display mx-auto mt-5 max-w-2xl break-words text-xl font-medium italic text-[#5e1430] sm:mt-6 sm:text-2xl md:text-3xl">
              {config.tagline}
            </p>

            <p className="mx-auto mt-3 max-w-2xl break-words text-sm leading-relaxed text-[#743e54] sm:text-base">
              {config.heroDescription}
            </p>

            {/* Quick Romantic Event Meta Pills */}
            <div className="mx-auto mt-7 flex flex-wrap items-center justify-center gap-2.5 text-xs font-medium text-[#520b23] sm:mt-8 sm:gap-3 sm:text-sm">
              <span className="rose-glass-card inline-flex max-w-full items-center gap-2 rounded-full px-3.5 py-2 sm:px-4">
                <Calendar className="h-4 w-4 shrink-0 text-[#be185d]" />
                <span className="break-words">{formattedDate}</span>
              </span>
              <span className="rose-glass-card inline-flex max-w-full items-center gap-2 rounded-full px-3.5 py-2 sm:px-4">
                <Clock className="h-4 w-4 shrink-0 text-[#be185d]" />
                <span className="break-words">{formattedTime}</span>
              </span>
              <span className="rose-glass-card inline-flex max-w-full items-center gap-2 rounded-full px-3.5 py-2 sm:px-4">
                <MapPin className="h-4 w-4 shrink-0 text-[#be185d]" />
                <span className="break-words">{config.venueName}</span>
              </span>
            </div>

            {/* Hero CTA — scrolls smoothly to Ticket Prices */}
            <div className="mx-auto mt-8 flex max-w-sm flex-col items-stretch justify-center sm:mt-10 sm:max-w-none sm:flex-row sm:items-center">
              <a
                href="#tickets"
                className="velvet-button inline-flex min-h-[48px] w-full max-w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-center text-sm leading-snug font-semibold whitespace-normal text-white transition active:scale-95 sm:w-auto sm:rounded-full sm:px-9 sm:py-4"
              >
                <Sparkles className="h-4 w-4 shrink-0 text-[#f9c6da]" />
                <span>View Ticket Prices</span>
              </a>
            </div>

            {config.heroImageUrl && (
              <RevealSection className="mt-10 sm:mt-14">
                <div className="relative mx-auto aspect-[16/10] max-w-5xl overflow-hidden rounded-2xl border-2 border-white shadow-2xl shadow-[#6b1031]/20 ring-1 ring-[#be185d]/20 sm:aspect-[21/9] sm:rounded-[2rem] sm:border-4">
                  <Image
                    src={config.heroImageUrl}
                    alt={config.concertTitle}
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#4b0920]/45 via-transparent to-transparent" />
                </div>
              </RevealSection>
            )}
          </div>
        </section>

        {/* ================================================================
            SECTION 2: ROYAL VELVET COUNTDOWN + DATE & TIME SHOWCASE
        ================================================================ */}
        <section id="datetime" className="px-3 py-4 sm:px-6 sm:py-6">
          <RevealSection className="velvet-gradient relative mx-auto max-w-6xl overflow-hidden rounded-3xl px-4 py-12 text-white shadow-2xl shadow-[#520b23]/30 sm:rounded-[2.5rem] sm:px-10 sm:py-16 md:px-12 md:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#f472b6]/25 blur-[90px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#fda4af]/20 blur-[90px]"
            />

            <div className="relative mx-auto max-w-4xl">
              <div className="mb-8 text-center sm:mb-10">
                {config.eventStatusLabel && (
                  <p className="inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-[#f9c6da]/30 bg-white/10 px-3.5 py-1 text-[10px] font-semibold tracking-[0.18em] text-[#fde2ee] uppercase sm:px-4 sm:text-[11px] sm:tracking-[0.24em]">
                    <Heart className="h-3 w-3 shrink-0 fill-[#f9a8d4] text-[#f9a8d4]" />
                    <span className="break-words">
                      {config.eventStatusLabel}
                    </span>
                  </p>
                )}
                <h2 className="font-display mt-3 text-3xl font-semibold text-[#fff7eb] sm:text-4xl md:text-5xl">
                  Counting Down to an Evening of Love
                </h2>
              </div>

              {config.showCountdown && (
                <div className="mb-6 sm:mb-8">
                  <CountdownTimer targetIso={eventDate.toISOString()} />
                </div>
              )}

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-4">
                <div className="min-w-0 rounded-2xl border border-white/15 bg-white/10 p-5 text-center backdrop-blur-md sm:p-6">
                  <Calendar className="mx-auto h-5 w-5 text-[#f9c6da]" />
                  <p className="mt-2.5 text-[10px] tracking-[0.2em] text-[#f9c6da] uppercase sm:mt-3 sm:text-[11px]">
                    Concert Date
                  </p>
                  <p className="mt-1.5 break-words text-sm font-semibold text-white sm:text-base">
                    {formattedDate}
                  </p>
                </div>

                <div className="min-w-0 rounded-2xl border border-white/15 bg-white/10 p-5 text-center backdrop-blur-md sm:p-6">
                  <Clock className="mx-auto h-5 w-5 text-[#f9c6da]" />
                  <p className="mt-2.5 text-[10px] tracking-[0.2em] text-[#f9c6da] uppercase sm:mt-3 sm:text-[11px]">
                    Showtime
                  </p>
                  <p className="mt-1.5 break-words text-sm font-semibold text-white sm:text-base">
                    {formattedTime}
                  </p>
                  {config.gatesOpenTime && (
                    <p className="mt-0.5 break-words text-xs text-[#f7d894]">
                      Gates open at {config.gatesOpenTime}
                    </p>
                  )}
                </div>

                <div className="min-w-0 rounded-2xl border border-white/15 bg-white/10 p-5 text-center backdrop-blur-md sm:p-6">
                  <MapPin className="mx-auto h-5 w-5 text-[#f9c6da]" />
                  <p className="mt-2.5 text-[10px] tracking-[0.2em] text-[#f9c6da] uppercase sm:mt-3 sm:text-[11px]">
                    Venue
                  </p>
                  <p className="mt-1.5 break-words text-sm font-semibold text-white sm:text-base">
                    {config.venueName}
                  </p>
                  {config.venueAddress && (
                    <p className="mt-0.5 break-words text-xs text-[#fbd5e5]">
                      {config.venueAddress}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </RevealSection>
        </section>

        {/* ================================================================
            SECTION 3: ARTIST LINEUP
        ================================================================ */}
        {config.showLineupSection && artists.length > 0 && (
          <section id="lineup" className="px-4 py-16 sm:px-6 sm:py-20">
            <div className="mx-auto max-w-6xl">
              <RevealSection className="mb-10 text-center sm:mb-12">
                <p className="text-[11px] font-semibold tracking-[0.24em] text-[#be185d] uppercase sm:text-xs">
                  Voices of Romance
                </p>
                <h2 className="font-display mt-2 text-3xl font-semibold text-[#520b23] sm:text-4xl md:text-5xl">
                  Artist Lineup
                </h2>
              </RevealSection>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                {artists.map((artist, idx) => (
                  <RevealSection key={artist.id} delayMs={idx * 70}>
                    <InteractiveCard
                      className={`rose-glass-card group h-full min-w-0 overflow-hidden rounded-3xl ${
                        artist.isHeadliner ? "ring-2 ring-[#9d174d]/35" : ""
                      }`}
                    >
                      <div className="relative aspect-[4/3] w-full bg-gradient-to-br from-[#fce7f3] via-[#fdf2f8] to-[#f9d5e5]">
                        {artist.imageUrl ? (
                          <Image
                            src={artist.imageUrl}
                            alt={artist.name}
                            fill
                            className="object-cover transition duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center">
                            <Mic2 className="h-12 w-12 text-[#be185d]/35" />
                          </div>
                        )}
                        {artist.isHeadliner && (
                          <span className="velvet-gradient absolute top-3.5 left-3.5 rounded-full px-3 py-1 text-[10px] font-bold tracking-widest text-[#fff5e1] uppercase shadow-md">
                            Headliner
                          </span>
                        )}
                      </div>

                      <div className="p-5 sm:p-6">
                        <p className="break-words text-xs font-semibold tracking-wider text-[#be185d] uppercase">
                          {artist.role}
                        </p>
                        <h3 className="font-display mt-1 break-words text-2xl font-semibold text-[#47081e]">
                          {artist.name}
                        </h3>
                        {artist.bio && (
                          <p className="mt-2 line-clamp-3 break-words text-sm leading-relaxed text-[#743e54]">
                            {artist.bio}
                          </p>
                        )}
                        {(artist.instagramUrl || artist.youtubeUrl) && (
                          <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold text-[#8b1840]">
                            {artist.instagramUrl && (
                              <a
                                href={artist.instagramUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:underline"
                              >
                                Instagram
                              </a>
                            )}
                            {artist.youtubeUrl && (
                              <a
                                href={artist.youtubeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:underline"
                              >
                                YouTube
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    </InteractiveCard>
                  </RevealSection>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ================================================================
            SECTION 4: TICKET PRICES (LINKED TO TICKETS MINISTRY)
        ================================================================ */}
        <section id="tickets" className="px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <RevealSection className="mb-10 text-center sm:mb-12">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#be185d] uppercase sm:text-xs sm:tracking-[0.26em]">
                Official Ticketing Partner — Tickets Ministry
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold text-[#520b23] sm:text-4xl md:text-5xl">
                Ticket Prices
              </h2>
              <p className="mx-auto mt-3 max-w-2xl break-words text-sm text-[#743e54]">
                {config.ticketsSectionNote}
              </p>
            </RevealSection>

            <RevealSection>
              <div className="rose-glass-card overflow-hidden rounded-3xl p-4 sm:rounded-[2rem] sm:p-7 lg:p-8">
                {ticketPrices.length === 0 ? (
                  <div className="mx-auto max-w-xl py-8 text-center">
                    <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fce7f3] text-[#8b1840]">
                      <Ticket className="h-7 w-7" />
                    </span>
                    <p className="mt-4 text-sm text-[#64253d]">
                      Ticket categories will be announced shortly. Book directly
                      via our official ticketing partner.
                    </p>
                  </div>
                ) : (
                  (() => {
                    const themeMap = resolveTicketThemes(ticketPrices);
                    return (
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
                        {ticketPrices.map((tier) => {
                          const theme = themeMap.get(tier.id)!;
                          const badge = ticketStatusBadge(
                            tier.status,
                            theme.isDark
                          );

                          return (
                            <InteractiveCard
                              key={tier.id}
                              className={`relative flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-2xl p-6 sm:rounded-3xl sm:p-7 ${theme.cardClass}`}
                            >
                              {/* Top Hierarchy Color Accent Strip */}
                              <div
                                aria-hidden="true"
                                className={`absolute top-0 right-0 left-0 h-1.5 ${theme.accentBarClass}`}
                              />

                              <div className="min-w-0 pt-1">
                                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                                  <span
                                    className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase ${theme.tierPillClass}`}
                                  >
                                    {theme.tierTag}
                                  </span>
                                  <span
                                    className={`shrink-0 whitespace-nowrap rounded-full border px-3 py-0.5 text-[11px] font-semibold ${badge.cls}`}
                                  >
                                    {badge.text}
                                  </span>
                                </div>

                                <h3
                                  className={`font-display min-w-0 break-words text-2xl font-semibold sm:text-3xl ${theme.titleClass}`}
                                >
                                  {tier.name}
                                </h3>

                                {tier.subtitle && (
                                  <p
                                    className={`mt-1.5 break-words text-xs font-medium ${theme.subtitleClass}`}
                                  >
                                    {tier.subtitle}
                                  </p>
                                )}

                                <p
                                  className={`mt-5 break-words text-3xl font-bold tracking-tight ${theme.priceClass}`}
                                >
                                  {formatLkr(tier.priceLkr)}
                                </p>

                                {tier.perks && tier.perks.length > 0 && (
                                  <ul
                                    className={`mt-6 space-y-2.5 border-t pt-5 text-sm ${theme.dividerClass} ${theme.perkTextClass}`}
                                  >
                                    {tier.perks.map((perk, pIdx) => (
                                      <li
                                        key={pIdx}
                                        className="flex items-start gap-2.5"
                                      >
                                        <CheckCircle2
                                          className={`mt-0.5 h-4 w-4 shrink-0 ${theme.perkIconClass}`}
                                        />
                                        <span className="min-w-0 break-words">
                                          {perk}
                                        </span>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>

                              {tier.customTicketUrl &&
                                tier.status !== "sold_out" &&
                                tier.status !== "coming_soon" && (
                                  <div
                                    className={`mt-6 border-t pt-4 ${theme.dividerClass}`}
                                  >
                                    <a
                                      href={tier.customTicketUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className={`flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-2xl px-4 py-2.5 text-center text-xs font-semibold tracking-wide uppercase transition sm:rounded-full ${
                                        theme.isDark
                                          ? "bg-white/15 text-white hover:bg-white/25"
                                          : "bg-[#6b1031]/10 text-[#6b1031] hover:bg-[#6b1031]/18"
                                      }`}
                                    >
                                      <span>Book This Tier</span>
                                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                                    </a>
                                  </div>
                                )}
                            </InteractiveCard>
                          );
                        })}
                      </div>
                    );
                  })()
                )}

                {/* Unified Tickets Ministry Action Bar seamlessly attached inside the same panel */}
                {config.ticketsMinistryUrl && (
                  <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-[#9d174d]/15 pt-6 text-center sm:mt-8 sm:flex-row sm:pt-7 sm:text-left">
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold tracking-[0.22em] text-[#be185d] uppercase">
                        Ready to Reserve Your Seats?
                      </p>
                      <p className="font-display mt-1 text-2xl font-semibold text-[#47081e] sm:text-[1.75rem]">
                        Book Officially on Tickets Ministry
                      </p>
                    </div>

                    <a
                      href={config.ticketsMinistryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="velvet-button inline-flex min-h-[50px] w-full shrink-0 items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-center text-xs leading-snug font-semibold tracking-wider whitespace-normal text-white uppercase transition active:scale-95 sm:w-auto sm:rounded-full sm:px-8"
                    >
                      <Ticket className="h-4 w-4 shrink-0" />
                      <span className="break-words">
                        {config.ticketsButtonLabel}
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" />
                    </a>
                  </div>
                )}
              </div>
            </RevealSection>
          </div>
        </section>

        {/* ================================================================
            SECTION 5: LOCATION & OFFICIAL TEASER
        ================================================================ */}
        <section id="location" className="px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <RevealSection className="mb-10 text-center">
              <p className="text-[11px] font-semibold tracking-[0.24em] text-[#be185d] uppercase sm:text-xs">
                Venue &amp; Directions
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold text-[#520b23] sm:text-4xl md:text-5xl">
                Location
              </h2>
            </RevealSection>

            <RevealSection>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
                <div className="rose-glass-card flex min-w-0 flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-6">
                  <div className="min-w-0">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#fce7f3] to-[#f9d5e5] text-[#8b1840]">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <h3 className="font-display mt-4 break-words text-2xl font-semibold text-[#47081e] sm:text-3xl">
                      {config.venueName}
                    </h3>
                    {config.venueAddress && (
                      <p className="mt-2 break-words text-sm font-medium text-[#6c2b44] sm:text-base">
                        {config.venueAddress}
                      </p>
                    )}
                    {config.venueNotes && (
                      <p className="mt-4 break-words text-sm leading-relaxed text-[#7c485c]">
                        {config.venueNotes}
                      </p>
                    )}
                  </div>

                  {config.venueMapUrl && (
                    <div className="mt-7 sm:mt-8">
                      <a
                        href={config.venueMapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="velvet-button inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl px-6 py-3 text-center text-xs leading-snug font-semibold tracking-wider whitespace-normal text-white uppercase transition active:scale-95 sm:w-auto sm:rounded-full"
                      >
                        <MapPin className="h-4 w-4 shrink-0" />
                        <span>Open in Google Maps</span>
                        <ArrowUpRight className="h-4 w-4 shrink-0" />
                      </a>
                    </div>
                  )}
                </div>

                <div className="rose-glass-card flex min-w-0 flex-col justify-center overflow-hidden rounded-3xl lg:col-span-6">
                  {config.teaserVideoEmbedUrl ? (
                    <div className="aspect-video w-full">
                      <iframe
                        src={config.teaserVideoEmbedUrl}
                        title={`${config.concertTitle} Official Teaser`}
                        className="h-full w-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        referrerPolicy="strict-origin-when-cross-origin"
                      />
                    </div>
                  ) : (
                    <div className="flex min-h-[220px] flex-col items-center justify-center bg-gradient-to-br from-[#fff3f8] to-[#fce4ee] p-6 text-center sm:min-h-[260px] sm:p-8">
                      <PlayCircle className="h-12 w-12 text-[#9d174d]/50" />
                      <p className="mt-3 text-sm font-semibold text-[#520b23]">
                        Official Concert Teaser
                      </p>
                      <p className="mt-1 max-w-xs text-xs text-[#7c485c]">
                        Add a YouTube or Vimeo link from the Admin Panel to
                        showcase your promo video here.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </RevealSection>
          </div>
        </section>

        {/* ================================================================
            SECTION 6: INTERACTIVE GALLERY (LIGHTBOX + VIDEO)
        ================================================================ */}
        {config.showGallerySection && mediaItems.length > 0 && (
          <section id="gallery" className="px-4 py-16 sm:px-6 sm:py-20">
            <div className="mx-auto max-w-6xl">
              <RevealSection className="mb-10 text-center sm:mb-12">
                <p className="text-[11px] font-semibold tracking-[0.24em] text-[#be185d] uppercase sm:text-xs">
                  Moments &amp; Highlights
                </p>
                <h2 className="font-display mt-2 text-3xl font-semibold text-[#520b23] sm:text-4xl md:text-5xl">
                  Gallery
                </h2>
              </RevealSection>

              <GalleryShowcase items={mediaItems} />
            </div>
          </section>
        )}
      </main>

      {/* ================================================================
          DEEP VELVET FOOTER & CONTACT
      ================================================================ */}
      <footer
        id="contact"
        className="velvet-gradient relative z-10 mt-10 px-4 py-14 text-[#fde8f0] sm:px-6 sm:py-16"
      >
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-10 md:flex-row">
          <div className="min-w-0 max-w-md">
            {useSinhalaIsiTitle ? (
              <h3 className="py-1">
                <span className="sr-only">{config.concertTitle}</span>
                <span
                  aria-hidden="true"
                  className="sinhala-gold-title-velvet block py-1 text-4xl leading-[1.2] sm:text-5xl"
                >
                  {ADARETA_MATHAKAYAK_ISI}
                </span>
              </h3>
            ) : (
              <h3 className="font-display break-words text-3xl font-semibold text-[#fff5e1]">
                {config.concertTitle}
              </h3>
            )}
            <p className="mt-2 break-words text-sm text-[#f7c8dc]">
              {config.tagline}
            </p>

            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-5 py-2.5 text-center text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white/20 sm:w-auto sm:rounded-full"
              >
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </a>
            )}
          </div>

          <div className="min-w-0 space-y-3 text-sm text-[#fde8f0]">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#f9c6da] uppercase">
              Contact &amp; Inquiries
            </p>
            {config.contactEmail && (
              <p className="flex items-center gap-2 break-all">
                <Mail className="h-4 w-4 shrink-0 text-[#f9a8d4]" />
                <span>{config.contactEmail}</span>
              </p>
            )}
            {config.contactNumbers && config.contactNumbers.length > 0 ? (
              <div className="space-y-2">
                {config.contactNumbers.map((person, idx) => (
                  <a
                    key={idx}
                    href={`tel:${person.phone.replace(/[^\d+]/g, "")}`}
                    className="flex flex-wrap items-center gap-x-2 gap-y-0.5 transition hover:text-white"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#f9a8d4]" />
                    <span className="font-semibold text-[#fff5e1]">
                      {person.name}:
                    </span>
                    <span className="break-words text-[#fde8f0]">
                      {person.phone}
                    </span>
                  </a>
                ))}
              </div>
            ) : config.contactPhone ? (
              <a
                href={`tel:${config.contactPhone.replace(/[^\d+]/g, "")}`}
                className="flex items-center gap-2 break-words transition hover:text-white"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#f9a8d4]" />
                <span>{config.contactPhone}</span>
              </a>
            ) : null}
            <div className="flex flex-wrap gap-4 pt-2 text-xs font-medium text-[#f9c6da]">
              {config.instagramUrl && (
                <a
                  href={config.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white hover:underline"
                >
                  Instagram
                </a>
              )}
              {config.facebookUrl && (
                <a
                  href={config.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white hover:underline"
                >
                  Facebook
                </a>
              )}
              {config.youtubeUrl && (
                <a
                  href={config.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white hover:underline"
                >
                  YouTube
                </a>
              )}
              {config.tiktokUrl && (
                <a
                  href={config.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white hover:underline"
                >
                  TikTok
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-center text-xs text-[#e8b4ca] sm:mt-12 sm:flex-row sm:text-left">
          <p className="break-words">
            &copy; {new Date().getFullYear()} {config.concertTitle}. Made with{" "}
            <Heart className="inline h-3 w-3 fill-[#f9a8d4] text-[#f9a8d4]" />{" "}
            for timeless memories.
          </p>
          <Link
            href="/admin"
            className="shrink-0 whitespace-nowrap transition hover:text-white"
          >
            Admin Panel
          </Link>
        </div>
      </footer>
    </div>
  );
}
