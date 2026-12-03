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
  Music2,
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
import { RosePetalsCanvas } from "@/components/public/RosePetalsCanvas";
import { ScrollProgressRibbon } from "@/components/public/ScrollProgressRibbon";
import {
  ADARETA_MATHAKAYAK_ISI,
  isDefaultConcertTitle,
} from "@/lib/isi-indee";
import { getPublicHomeData } from "@/lib/public-data";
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

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-[#fffbfd] via-[#fdf1f6] to-[#fff8fb] text-[#351120]">
      {/* Scroll Progress Shimmer & Falling Rose Petals */}
      <ScrollProgressRibbon />
      <RosePetalsCanvas />

      {/* Soft Blush & Velvet Ambient Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="animate-float-slow absolute -top-36 left-1/2 h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-br from-[#fbcfe8]/55 via-[#fda4af]/30 to-transparent blur-[110px]" />
        <div className="absolute top-[38%] -right-36 h-[440px] w-[440px] rounded-full bg-[#f9a8d4]/30 blur-[120px]" />
        <div className="absolute bottom-10 -left-32 h-[420px] w-[420px] rounded-full bg-[#be185d]/12 blur-[120px]" />
      </div>

      {/* Frosted Pearl Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#9d174d]/10 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
          <a href="#hero" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#be185d]/25 bg-gradient-to-br from-[#fff0f6] to-[#fce1ec] text-[#7c1438] shadow-sm">
              <Music2 className="h-4 w-4" />
            </span>
            <div>
              {useSinhalaIsiTitle ? (
                <>
                  <span className="sr-only">{config.concertTitle}</span>
                  <span
                    aria-hidden="true"
                    className="sinhala-gold-title block py-0.5 text-2xl leading-none"
                  >
                    {ADARETA_MATHAKAYAK_ISI}
                  </span>
                  <span className="mt-0.5 block text-[9px] font-semibold tracking-[0.26em] text-[#8d4360] uppercase">
                    Adareta Mathakayak · Live
                  </span>
                </>
              ) : (
                <>
                  <span className="font-display block text-xl font-semibold tracking-wide text-[#5e0d29]">
                    {config.concertTitle}
                  </span>
                  <span className="block text-[10px] tracking-[0.25em] text-[#8d4360] uppercase">
                    Live in Concert
                  </span>
                </>
              )}
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#64253d] md:flex">
            <a href="#datetime" className="transition hover:text-[#be185d]">
              Date &amp; Time
            </a>
            {config.showLineupSection && artists.length > 0 && (
              <a href="#lineup" className="transition hover:text-[#be185d]">
                Lineup
              </a>
            )}
            <a href="#tickets" className="transition hover:text-[#be185d]">
              Tickets
            </a>
            <a href="#location" className="transition hover:text-[#be185d]">
              Location
            </a>
            {config.showGallerySection && mediaItems.length > 0 && (
              <a href="#gallery" className="transition hover:text-[#be185d]">
                Gallery
              </a>
            )}
            <a href="#contact" className="transition hover:text-[#be185d]">
              Contact
            </a>
          </nav>

          <a
            href={primaryTicketsUrl}
            target={isExternalTicketsUrl ? "_blank" : undefined}
            rel={isExternalTicketsUrl ? "noopener noreferrer" : undefined}
            className="velvet-button inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition active:scale-95"
          >
            Buy Tickets
            {isExternalTicketsUrl && <ArrowUpRight className="h-3.5 w-3.5" />}
          </a>
        </div>
      </header>

      <main className="relative z-10">
        {/* ================================================================
            SECTION 1: LUMINOUS PEARL & BLUSH HERO
        ================================================================ */}
        <section
          id="hero"
          className="relative overflow-hidden px-6 pt-16 pb-20 md:pt-24 md:pb-28"
        >
          <div className="mx-auto max-w-6xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#be185d]/20 bg-white/85 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#831843] uppercase shadow-sm backdrop-blur-md">
              <Heart className="animate-pulse-soft h-3.5 w-3.5 fill-[#db2777] text-[#db2777]" />
              {config.badgeText}
            </div>

            {useSinhalaIsiTitle ? (
              <div className="mx-auto max-w-5xl">
                <h1 className="mx-auto">
                  <span className="sr-only">
                    {config.concertTitle} — ආදරේට මතකයක්
                  </span>
                  <span
                    aria-hidden="true"
                    className="sinhala-gold-title block px-2 py-3 text-6xl leading-[1.3] sm:text-7xl md:text-8xl lg:text-[7rem]"
                  >
                    {ADARETA_MATHAKAYAK_ISI}
                  </span>
                </h1>
                <div className="mt-1 flex items-center justify-center gap-3">
                  <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#be185d]/50" />
                  <p className="text-xs font-semibold tracking-[0.38em] text-[#7c1438] uppercase sm:text-sm">
                    Adareta Mathakayak
                  </p>
                  <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#be185d]/50" />
                </div>
              </div>
            ) : (
              <h1 className="font-display mx-auto max-w-4xl bg-gradient-to-r from-[#5e0d29] via-[#9d174d] to-[#6b1031] bg-clip-text text-5xl leading-[1.08] font-semibold tracking-tight text-transparent sm:text-6xl md:text-7xl lg:text-8xl">
                {config.concertTitle}
              </h1>
            )}

            <p className="font-display mx-auto mt-6 max-w-2xl text-2xl font-medium italic text-[#5e1430] md:text-3xl">
              {config.tagline}
            </p>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#743e54] md:text-base">
              {config.heroDescription}
            </p>

            {/* Quick Romantic Event Meta Pills */}
            <div className="mx-auto mt-8 flex flex-wrap items-center justify-center gap-3 text-sm font-medium text-[#520b23]">
              <span className="rose-glass-card inline-flex items-center gap-2 rounded-full px-4 py-2">
                <Calendar className="h-4 w-4 text-[#be185d]" />
                {formattedDate}
              </span>
              <span className="rose-glass-card inline-flex items-center gap-2 rounded-full px-4 py-2">
                <Clock className="h-4 w-4 text-[#be185d]" />
                {formattedTime}
              </span>
              <span className="rose-glass-card inline-flex items-center gap-2 rounded-full px-4 py-2">
                <MapPin className="h-4 w-4 text-[#be185d]" />
                {config.venueName}
              </span>
            </div>

            {/* Hero CTAs */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href={primaryTicketsUrl}
                target={isExternalTicketsUrl ? "_blank" : undefined}
                rel={isExternalTicketsUrl ? "noopener noreferrer" : undefined}
                className="velvet-button inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-semibold text-white transition active:scale-95"
              >
                <Ticket className="h-4 w-4" />
                {config.ticketsButtonLabel}
                {isExternalTicketsUrl && <ArrowUpRight className="h-4 w-4" />}
              </a>
              <a
                href="#tickets"
                className="inline-flex items-center gap-2 rounded-full border border-[#9d174d]/25 bg-white/85 px-7 py-4 text-sm font-semibold text-[#6b1031] shadow-sm backdrop-blur-md transition hover:border-[#be185d]/50 hover:bg-[#fff0f6]"
              >
                <Sparkles className="h-4 w-4 text-[#be185d]" />
                View Ticket Prices
              </a>
            </div>

            {config.heroImageUrl && (
              <RevealSection className="mt-14">
                <div className="relative mx-auto aspect-[21/9] max-w-5xl overflow-hidden rounded-[2rem] border-4 border-white shadow-2xl shadow-[#6b1031]/20 ring-1 ring-[#be185d]/20">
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
        <section id="datetime" className="px-4 py-6 sm:px-6">
          <RevealSection className="velvet-gradient relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] px-6 py-16 text-white shadow-2xl shadow-[#520b23]/30 sm:px-12 md:py-20">
            {/* Soft Pink Velvet Glows inside the banner */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#f472b6]/25 blur-[90px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#fda4af]/20 blur-[90px]"
            />

            <div className="relative mx-auto max-w-4xl">
              <div className="mb-10 text-center">
                {config.eventStatusLabel && (
                  <p className="inline-flex items-center gap-2 rounded-full border border-[#f9c6da]/30 bg-white/10 px-4 py-1 text-[11px] font-semibold tracking-[0.24em] text-[#fde2ee] uppercase">
                    <Heart className="h-3 w-3 fill-[#f9a8d4] text-[#f9a8d4]" />
                    {config.eventStatusLabel}
                  </p>
                )}
                <h2 className="font-display mt-3 text-4xl font-semibold text-[#fff7eb] md:text-5xl">
                  Counting Down to an Evening of Love
                </h2>
              </div>

              {config.showCountdown && (
                <div className="mb-8">
                  <CountdownTimer targetIso={eventDate.toISOString()} />
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/15 bg-white/10 p-6 text-center backdrop-blur-md">
                  <Calendar className="mx-auto h-5 w-5 text-[#f9c6da]" />
                  <p className="mt-3 text-[11px] tracking-[0.22em] text-[#f9c6da] uppercase">
                    Concert Date
                  </p>
                  <p className="mt-1.5 text-base font-semibold text-white">
                    {formattedDate}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/15 bg-white/10 p-6 text-center backdrop-blur-md">
                  <Clock className="mx-auto h-5 w-5 text-[#f9c6da]" />
                  <p className="mt-3 text-[11px] tracking-[0.22em] text-[#f9c6da] uppercase">
                    Showtime
                  </p>
                  <p className="mt-1.5 text-base font-semibold text-white">
                    {formattedTime}
                  </p>
                  {config.gatesOpenTime && (
                    <p className="mt-0.5 text-xs text-[#f7d894]">
                      Gates open at {config.gatesOpenTime}
                    </p>
                  )}
                </div>

                <div className="rounded-2xl border border-white/15 bg-white/10 p-6 text-center backdrop-blur-md">
                  <MapPin className="mx-auto h-5 w-5 text-[#f9c6da]" />
                  <p className="mt-3 text-[11px] tracking-[0.22em] text-[#f9c6da] uppercase">
                    Venue
                  </p>
                  <p className="mt-1.5 text-base font-semibold text-white">
                    {config.venueName}
                  </p>
                  {config.venueAddress && (
                    <p className="mt-0.5 text-xs text-[#fbd5e5]">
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
          <section id="lineup" className="px-6 py-20">
            <div className="mx-auto max-w-6xl">
              <RevealSection className="mb-12 text-center">
                <p className="text-xs font-semibold tracking-[0.26em] text-[#be185d] uppercase">
                  Voices of Romance
                </p>
                <h2 className="font-display mt-2 text-4xl font-semibold text-[#520b23] md:text-5xl">
                  Artist Lineup
                </h2>
              </RevealSection>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {artists.map((artist, idx) => (
                  <RevealSection key={artist.id} delayMs={idx * 70}>
                    <InteractiveCard
                      className={`rose-glass-card group h-full overflow-hidden rounded-3xl ${
                        artist.isHeadliner
                          ? "ring-2 ring-[#9d174d]/35"
                          : ""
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
                          <span className="velvet-gradient absolute top-4 left-4 rounded-full px-3.5 py-1 text-[10px] font-bold tracking-widest text-[#fff5e1] uppercase shadow-md">
                            Headliner
                          </span>
                        )}
                      </div>

                      <div className="p-6">
                        <p className="text-xs font-semibold tracking-wider text-[#be185d] uppercase">
                          {artist.role}
                        </p>
                        <h3 className="font-display mt-1 text-2xl font-semibold text-[#47081e]">
                          {artist.name}
                        </h3>
                        {artist.bio && (
                          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#743e54]">
                            {artist.bio}
                          </p>
                        )}
                        {(artist.instagramUrl || artist.youtubeUrl) && (
                          <div className="mt-4 flex gap-3 text-xs font-semibold text-[#8b1840]">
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
        <section id="tickets" className="px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <RevealSection className="mb-12 text-center">
              <p className="text-xs font-semibold tracking-[0.26em] text-[#be185d] uppercase">
                Official Ticketing Partner — Tickets Ministry
              </p>
              <h2 className="font-display mt-2 text-4xl font-semibold text-[#520b23] md:text-5xl">
                Ticket Prices
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm text-[#743e54]">
                {config.ticketsSectionNote}
              </p>
            </RevealSection>

            {ticketPrices.length === 0 ? (
              <RevealSection>
                <div className="rose-glass-card mx-auto max-w-xl rounded-3xl p-10 text-center">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fce7f3] text-[#8b1840]">
                    <Ticket className="h-7 w-7" />
                  </span>
                  <p className="mt-4 text-sm text-[#64253d]">
                    Ticket categories will be announced shortly. Book directly
                    via our official ticketing partner.
                  </p>
                  {config.ticketsMinistryUrl && (
                    <a
                      href={config.ticketsMinistryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="velvet-button mt-6 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-semibold tracking-wider text-white uppercase transition"
                    >
                      {config.ticketsButtonLabel}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </RevealSection>
            ) : (
              <div className="grid gap-6 md:grid-cols-3">
                {ticketPrices.map((tier, idx) => {
                  const isVelvet = tier.isHighlighted;
                  const badge = ticketStatusBadge(tier.status, isVelvet);
                  const buyUrl =
                    tier.customTicketUrl || config.ticketsMinistryUrl;
                  const canBuy =
                    Boolean(buyUrl) &&
                    tier.status !== "sold_out" &&
                    tier.status !== "coming_soon";

                  return (
                    <RevealSection key={tier.id} delayMs={idx * 80}>
                      <InteractiveCard
                        className={`flex h-full flex-col justify-between rounded-3xl p-7 ${
                          isVelvet
                            ? "velvet-glass-card text-white"
                            : "rose-glass-card text-[#47081e]"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <h3
                              className={`font-display text-2xl font-semibold ${
                                isVelvet ? "text-[#fff5e1]" : "text-[#520b23]"
                              }`}
                            >
                              {tier.name}
                            </h3>
                            <span
                              className={`rounded-full border px-3 py-0.5 text-[11px] font-semibold ${badge.cls}`}
                            >
                              {badge.text}
                            </span>
                          </div>

                          {tier.subtitle && (
                            <p
                              className={`mt-1 text-xs ${
                                isVelvet ? "text-[#f9c6da]" : "text-[#8a4a63]"
                              }`}
                            >
                              {tier.subtitle}
                            </p>
                          )}

                          <p
                            className={`mt-5 text-3xl font-bold tracking-tight ${
                              isVelvet ? "text-[#f7d894]" : "text-[#6b1031]"
                            }`}
                          >
                            {formatLkr(tier.priceLkr)}
                          </p>

                          {tier.perks && tier.perks.length > 0 && (
                            <ul
                              className={`mt-6 space-y-2.5 text-sm ${
                                isVelvet ? "text-[#fde8f0]" : "text-[#5c253b]"
                              }`}
                            >
                              {tier.perks.map((perk, pIdx) => (
                                <li
                                  key={pIdx}
                                  className="flex items-start gap-2.5"
                                >
                                  <CheckCircle2
                                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                                      isVelvet
                                        ? "text-[#f9a8d4]"
                                        : "text-[#be185d]"
                                    }`}
                                  />
                                  <span>{perk}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>

                        <div
                          className={`mt-8 border-t pt-5 ${
                            isVelvet
                              ? "border-white/15"
                              : "border-[#9d174d]/12"
                          }`}
                        >
                          {canBuy && buyUrl ? (
                            <a
                              href={buyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-xs font-semibold tracking-wider uppercase transition active:scale-95 ${
                                isVelvet
                                  ? "bg-gradient-to-r from-[#fff4f8] to-[#fce1ec] text-[#6b1031] shadow-md hover:brightness-105"
                                  : "velvet-button text-white"
                              }`}
                            >
                              {config.ticketsButtonLabel}
                              <ArrowUpRight className="h-4 w-4" />
                            </a>
                          ) : (
                            <div
                              className={`rounded-full border px-4 py-3 text-center text-xs font-semibold tracking-wider uppercase ${
                                isVelvet
                                  ? "border-white/20 bg-white/10 text-[#f9c6da]"
                                  : "border-[#9d174d]/15 bg-[#fdf0f5] text-[#8a4a63]"
                              }`}
                            >
                              {tier.status === "sold_out"
                                ? "Sold Out"
                                : "Coming Soon"}
                            </div>
                          )}
                        </div>
                      </InteractiveCard>
                    </RevealSection>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* ================================================================
            SECTION 5: LOCATION & OFFICIAL TEASER
        ================================================================ */}
        <section id="location" className="px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <RevealSection className="mb-10 text-center">
              <p className="text-xs font-semibold tracking-[0.26em] text-[#be185d] uppercase">
                Venue &amp; Directions
              </p>
              <h2 className="font-display mt-2 text-4xl font-semibold text-[#520b23] md:text-5xl">
                Location
              </h2>
            </RevealSection>

            <RevealSection>
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="rose-glass-card flex flex-col justify-between rounded-3xl p-8 lg:col-span-6">
                  <div>
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#fce7f3] to-[#f9d5e5] text-[#8b1840]">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <h3 className="font-display mt-4 text-3xl font-semibold text-[#47081e]">
                      {config.venueName}
                    </h3>
                    {config.venueAddress && (
                      <p className="mt-2 text-base font-medium text-[#6c2b44]">
                        {config.venueAddress}
                      </p>
                    )}
                    {config.venueNotes && (
                      <p className="mt-4 text-sm leading-relaxed text-[#7c485c]">
                        {config.venueNotes}
                      </p>
                    )}
                  </div>

                  {config.venueMapUrl && (
                    <div className="mt-8">
                      <a
                        href={config.venueMapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="velvet-button inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase transition active:scale-95"
                      >
                        <MapPin className="h-4 w-4" />
                        Open in Google Maps
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  )}
                </div>

                <div className="rose-glass-card flex flex-col justify-center overflow-hidden rounded-3xl lg:col-span-6">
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
                    <div className="flex min-h-[260px] flex-col items-center justify-center bg-gradient-to-br from-[#fff3f8] to-[#fce4ee] p-8 text-center">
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
          <section id="gallery" className="px-6 py-20">
            <div className="mx-auto max-w-6xl">
              <RevealSection className="mb-12 text-center">
                <p className="text-xs font-semibold tracking-[0.26em] text-[#be185d] uppercase">
                  Moments &amp; Highlights
                </p>
                <h2 className="font-display mt-2 text-4xl font-semibold text-[#520b23] md:text-5xl">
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
        className="velvet-gradient relative z-10 mt-10 px-6 py-16 text-[#fde8f0]"
      >
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-md">
            {useSinhalaIsiTitle ? (
              <h3 className="py-1">
                <span className="sr-only">{config.concertTitle}</span>
                <span
                  aria-hidden="true"
                  className="sinhala-gold-title-velvet block py-1 text-5xl leading-[1.2]"
                >
                  {ADARETA_MATHAKAYAK_ISI}
                </span>
              </h3>
            ) : (
              <h3 className="font-display text-3xl font-semibold text-[#fff5e1]">
                {config.concertTitle}
              </h3>
            )}
            <p className="mt-2 text-sm text-[#f7c8dc]">{config.tagline}</p>

            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
              >
                Chat on WhatsApp
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          <div className="space-y-3 text-sm text-[#fde8f0]">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#f9c6da] uppercase">
              Contact &amp; Inquiries
            </p>
            {config.contactEmail && (
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#f9a8d4]" />
                {config.contactEmail}
              </p>
            )}
            {config.contactPhone && (
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#f9a8d4]" />
                {config.contactPhone}
              </p>
            )}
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

        <div className="mx-auto mt-12 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-[#e8b4ca] sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {config.concertTitle}. Made with{" "}
            <Heart className="inline h-3 w-3 fill-[#f9a8d4] text-[#f9a8d4]" />{" "}
            for timeless memories.
          </p>
          <Link href="/admin" className="transition hover:text-white">
            Admin Panel
          </Link>
        </div>
      </footer>
    </div>
  );
}
