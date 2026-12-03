import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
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
import {
  ADARETA_MATHAKAYAK_ISI,
  isDefaultConcertTitle,
} from "@/lib/isi-indee";
import { getPublicHomeData } from "@/lib/public-data";
import { formatLkr } from "@/lib/utils";

export const dynamic = "force-dynamic";

function ticketStatusBadge(status: string) {
  switch (status) {
    case "available":
      return {
        text: "Available",
        cls: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
      };
    case "limited":
      return {
        text: "Limited",
        cls: "bg-amber-500/15 text-amber-300 border-amber-500/30",
      };
    case "sold_out":
      return {
        text: "Sold Out",
        cls: "bg-rose-500/15 text-rose-300 border-rose-500/30",
      };
    default:
      return {
        text: "Coming Soon",
        cls: "bg-[#d9a756]/15 text-[#f0cf90] border-[#d9a756]/30",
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
    <div className="relative min-h-screen bg-[#08070b] text-[#f6f1e9]">
      {/* Ambient Stage Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-48 left-1/2 h-[540px] w-[780px] -translate-x-1/2 rounded-full bg-[#9f2c48]/22 blur-[140px]" />
        <div className="absolute top-[38%] -right-40 h-[460px] w-[460px] rounded-full bg-[#d9a756]/12 blur-[130px]" />
        <div className="absolute bottom-0 -left-40 h-[420px] w-[420px] rounded-full bg-[#7a2840]/15 blur-[130px]" />
      </div>

      {/* Sticky Navigation */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#08070b]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#hero" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d9a756]/40 bg-[#d9a756]/10 text-[#f0cf90]">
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
                  <span className="mt-0.5 block text-[9px] tracking-[0.26em] text-[#a69ea9] uppercase">
                    Adareta Mathakayak · Live
                  </span>
                </>
              ) : (
                <>
                  <span className="font-display block text-xl font-semibold tracking-wide text-[#f8e5b8]">
                    {config.concertTitle}
                  </span>
                  <span className="block text-[10px] tracking-[0.25em] text-[#a69ea9] uppercase">
                    Live in Concert
                  </span>
                </>
              )}
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm text-[#d2c8d5] md:flex">
            <a href="#datetime" className="transition hover:text-[#f0cf90]">
              Date &amp; Time
            </a>
            {config.showLineupSection && artists.length > 0 && (
              <a href="#lineup" className="transition hover:text-[#f0cf90]">
                Lineup
              </a>
            )}
            <a href="#tickets" className="transition hover:text-[#f0cf90]">
              Tickets
            </a>
            <a href="#location" className="transition hover:text-[#f0cf90]">
              Location
            </a>
            {config.showGallerySection && mediaItems.length > 0 && (
              <a href="#gallery" className="transition hover:text-[#f0cf90]">
                Gallery
              </a>
            )}
            <a href="#contact" className="transition hover:text-[#f0cf90]">
              Contact
            </a>
          </nav>

          <a
            href={primaryTicketsUrl}
            target={isExternalTicketsUrl ? "_blank" : undefined}
            rel={isExternalTicketsUrl ? "noopener noreferrer" : undefined}
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#d9a756] to-[#c48d3a] px-5 py-2 text-xs font-semibold tracking-wider text-[#08070b] uppercase transition hover:brightness-110"
          >
            Buy Tickets
            {isExternalTicketsUrl && <ArrowUpRight className="h-3.5 w-3.5" />}
          </a>
        </div>
      </header>

      <main>
        {/* ================================================================
            SECTION 1: HERO
        ================================================================ */}
        <section
          id="hero"
          className="relative overflow-hidden px-6 pt-20 pb-20 md:pt-28 md:pb-24"
        >
          <div className="mx-auto max-w-6xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d9a756]/30 bg-[#d9a756]/10 px-4 py-1.5 text-xs font-medium tracking-[0.2em] text-[#f0cf90] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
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
                    className="sinhala-gold-title block px-2 py-3 text-6xl leading-[1.28] sm:text-7xl md:text-8xl lg:text-[6.5rem]"
                  >
                    {ADARETA_MATHAKAYAK_ISI}
                  </span>
                </h1>
                <p className="mt-1 text-xs font-semibold tracking-[0.38em] text-[#d9a756]/90 uppercase sm:text-sm">
                  Adareta Mathakayak
                </p>
              </div>
            ) : (
              <h1 className="font-display gold-gradient-text mx-auto max-w-4xl text-5xl leading-[1.05] font-semibold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
                {config.concertTitle}
              </h1>
            )}

            <p className="mx-auto mt-5 max-w-2xl text-lg font-medium text-[#e4d9e8] md:text-xl">
              {config.tagline}
            </p>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#a69ea9] md:text-base">
              {config.heroDescription}
            </p>

            {/* Quick Highlights Strip */}
            <div className="mx-auto mt-8 flex flex-wrap items-center justify-center gap-3 text-sm text-[#e8dfd4]">
              <span className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-2">
                <Calendar className="h-4 w-4 text-[#d9a756]" />
                {formattedDate}
              </span>
              <span className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-2">
                <Clock className="h-4 w-4 text-[#d9a756]" />
                {formattedTime}
              </span>
              <span className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-2">
                <MapPin className="h-4 w-4 text-[#d9a756]" />
                {config.venueName}
              </span>
            </div>

            {/* Hero CTAs */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href={primaryTicketsUrl}
                target={isExternalTicketsUrl ? "_blank" : undefined}
                rel={isExternalTicketsUrl ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#d9a756] to-[#c48d3a] px-8 py-3.5 text-sm font-semibold text-[#08070b] shadow-lg shadow-[#d9a756]/25 transition hover:brightness-110"
              >
                <Ticket className="h-4 w-4" />
                {config.ticketsButtonLabel}
                {isExternalTicketsUrl && <ArrowUpRight className="h-4 w-4" />}
              </a>
              <a
                href="#tickets"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-[#f6f1e9] transition hover:border-[#d9a756]/40 hover:bg-white/10"
              >
                View Ticket Prices
              </a>
            </div>

            {config.heroImageUrl && (
              <div className="relative mx-auto mt-14 aspect-[21/9] max-w-5xl overflow-hidden rounded-3xl border border-[#d9a756]/25 shadow-2xl">
                <Image
                  src={config.heroImageUrl}
                  alt={config.concertTitle}
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08070b]/75 via-transparent to-transparent" />
              </div>
            )}
          </div>
        </section>

        {/* ================================================================
            SECTION 2: COUNTDOWN + DATE & TIME
        ================================================================ */}
        <section
          id="datetime"
          className="border-t border-white/10 px-6 py-20"
        >
          <div className="mx-auto max-w-5xl">
            <div className="mb-10 text-center">
              {config.eventStatusLabel && (
                <p className="text-xs font-semibold tracking-[0.25em] text-[#d9a756] uppercase">
                  {config.eventStatusLabel}
                </p>
              )}
              <h2 className="font-display mt-2 text-4xl font-semibold text-[#f8e5b8] md:text-5xl">
                Mark Your Calendar
              </h2>
            </div>

            {config.showCountdown && (
              <div className="mb-8">
                <CountdownTimer targetIso={eventDate.toISOString()} />
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="glass-panel rounded-2xl p-6 text-center">
                <Calendar className="mx-auto h-6 w-6 text-[#d9a756]" />
                <p className="mt-3 text-xs tracking-[0.2em] text-[#a69ea9] uppercase">
                  Concert Date
                </p>
                <p className="mt-1.5 text-base font-semibold text-[#f6f1e9]">
                  {formattedDate}
                </p>
              </div>

              <div className="glass-panel rounded-2xl p-6 text-center">
                <Clock className="mx-auto h-6 w-6 text-[#d9a756]" />
                <p className="mt-3 text-xs tracking-[0.2em] text-[#a69ea9] uppercase">
                  Showtime
                </p>
                <p className="mt-1.5 text-base font-semibold text-[#f6f1e9]">
                  {formattedTime}
                </p>
                {config.gatesOpenTime && (
                  <p className="mt-0.5 text-xs text-[#f0cf90]">
                    Gates open at {config.gatesOpenTime}
                  </p>
                )}
              </div>

              <div className="glass-panel rounded-2xl p-6 text-center">
                <MapPin className="mx-auto h-6 w-6 text-[#d9a756]" />
                <p className="mt-3 text-xs tracking-[0.2em] text-[#a69ea9] uppercase">
                  Venue
                </p>
                <p className="mt-1.5 text-base font-semibold text-[#f6f1e9]">
                  {config.venueName}
                </p>
                {config.venueAddress && (
                  <p className="mt-0.5 text-xs text-[#a69ea9]">
                    {config.venueAddress}
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 3: ARTIST LINEUP
        ================================================================ */}
        {config.showLineupSection && artists.length > 0 && (
          <section
            id="lineup"
            className="border-t border-white/10 px-6 py-20"
          >
            <div className="mx-auto max-w-6xl">
              <div className="mb-12 text-center">
                <p className="text-xs font-semibold tracking-[0.25em] text-[#d9a756] uppercase">
                  Performing Live
                </p>
                <h2 className="font-display mt-2 text-4xl font-semibold text-[#f8e5b8] md:text-5xl">
                  Artist Lineup
                </h2>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {artists.map((artist) => (
                  <article
                    key={artist.id}
                    className={`glass-panel group overflow-hidden rounded-3xl transition hover:border-[#d9a756]/45 ${
                      artist.isHeadliner ? "ring-1 ring-[#d9a756]/35" : ""
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full bg-gradient-to-br from-[#231522] via-[#130f18] to-[#0b090f]">
                      {artist.imageUrl ? (
                        <Image
                          src={artist.imageUrl}
                          alt={artist.name}
                          fill
                          className="object-cover transition duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <Mic2 className="h-12 w-12 text-[#d9a756]/35" />
                        </div>
                      )}
                      {artist.isHeadliner && (
                        <span className="absolute top-4 left-4 rounded-full bg-[#d9a756] px-3 py-1 text-[10px] font-bold tracking-widest text-[#08070b] uppercase">
                          Headliner
                        </span>
                      )}
                    </div>

                    <div className="p-6">
                      <p className="text-xs font-medium tracking-wider text-[#d9a756] uppercase">
                        {artist.role}
                      </p>
                      <h3 className="font-display mt-1 text-2xl font-semibold text-[#f6f1e9]">
                        {artist.name}
                      </h3>
                      {artist.bio && (
                        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#a69ea9]">
                          {artist.bio}
                        </p>
                      )}
                      {(artist.instagramUrl || artist.youtubeUrl) && (
                        <div className="mt-4 flex gap-3 text-xs text-[#f0cf90]">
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
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ================================================================
            SECTION 4: TICKET PRICES (LINKED TO TICKETS MINISTRY)
        ================================================================ */}
        <section
          id="tickets"
          className="border-t border-white/10 px-6 py-20"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 text-center">
              <p className="text-xs font-semibold tracking-[0.25em] text-[#d9a756] uppercase">
                Official Ticketing Partner — Tickets Ministry
              </p>
              <h2 className="font-display mt-2 text-4xl font-semibold text-[#f8e5b8] md:text-5xl">
                Ticket Prices
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm text-[#a69ea9]">
                {config.ticketsSectionNote}
              </p>
            </div>

            {ticketPrices.length === 0 ? (
              <div className="glass-panel mx-auto max-w-xl rounded-3xl p-10 text-center">
                <Ticket className="mx-auto h-10 w-10 text-[#d9a756]" />
                <p className="mt-4 text-sm text-[#d2c8d5]">
                  Ticket categories will be announced shortly. Book directly via
                  our official ticketing partner.
                </p>
                {config.ticketsMinistryUrl && (
                  <a
                    href={config.ticketsMinistryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#d9a756] to-[#c48d3a] px-7 py-3 text-xs font-semibold tracking-wider text-[#08070b] uppercase transition hover:brightness-110"
                  >
                    {config.ticketsButtonLabel}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-3">
                {ticketPrices.map((tier) => {
                  const badge = ticketStatusBadge(tier.status);
                  const buyUrl =
                    tier.customTicketUrl || config.ticketsMinistryUrl;
                  const canBuy =
                    Boolean(buyUrl) &&
                    tier.status !== "sold_out" &&
                    tier.status !== "coming_soon";

                  return (
                    <div
                      key={tier.id}
                      className={`glass-panel flex flex-col justify-between rounded-3xl p-7 transition hover:border-[#d9a756]/50 ${
                        tier.isHighlighted
                          ? "ring-2 ring-[#d9a756]/55"
                          : ""
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-display text-2xl font-semibold text-[#f8e5b8]">
                            {tier.name}
                          </h3>
                          <span
                            className={`rounded-full border px-3 py-0.5 text-[11px] font-medium ${badge.cls}`}
                          >
                            {badge.text}
                          </span>
                        </div>

                        {tier.subtitle && (
                          <p className="mt-1 text-xs text-[#c7bccb]">
                            {tier.subtitle}
                          </p>
                        )}

                        <p className="mt-5 text-3xl font-bold tracking-tight text-white">
                          {formatLkr(tier.priceLkr)}
                        </p>

                        {tier.perks && tier.perks.length > 0 && (
                          <ul className="mt-6 space-y-2.5 text-sm text-[#dfd6e3]">
                            {tier.perks.map((perk, idx) => (
                              <li key={idx} className="flex items-start gap-2.5">
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d9a756]" />
                                <span>{perk}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      <div className="mt-8 border-t border-white/10 pt-5">
                        {canBuy && buyUrl ? (
                          <a
                            href={buyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#d9a756] to-[#c48d3a] px-4 py-3 text-xs font-semibold tracking-wider text-[#08070b] uppercase transition hover:brightness-110"
                          >
                            {config.ticketsButtonLabel}
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        ) : (
                          <div className="rounded-full border border-white/10 bg-white/5 px-4 py-3 text-center text-xs font-semibold tracking-wider text-[#a69ea9] uppercase">
                            {tier.status === "sold_out"
                              ? "Sold Out"
                              : "Coming Soon"}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* ================================================================
            SECTION 5: LOCATION & VENUE (+ OPTIONAL TEASER VIDEO)
        ================================================================ */}
        <section
          id="location"
          className="border-t border-white/10 px-6 py-20"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 text-center">
              <p className="text-xs font-semibold tracking-[0.25em] text-[#d9a756] uppercase">
                Venue &amp; Directions
              </p>
              <h2 className="font-display mt-2 text-4xl font-semibold text-[#f8e5b8] md:text-5xl">
                Location
              </h2>
            </div>

            <div className="grid gap-8 lg:grid-cols-12">
              <div className="glass-panel flex flex-col justify-between rounded-3xl p-8 lg:col-span-6">
                <div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#d9a756]/35 bg-[#d9a756]/10 text-[#f0cf90]">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <h3 className="font-display mt-4 text-3xl font-semibold text-[#f8e5b8]">
                    {config.venueName}
                  </h3>
                  {config.venueAddress && (
                    <p className="mt-2 text-base text-[#dfd6e3]">
                      {config.venueAddress}
                    </p>
                  )}
                  {config.venueNotes && (
                    <p className="mt-4 text-sm leading-relaxed text-[#a69ea9]">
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
                      className="inline-flex items-center gap-2 rounded-full border border-[#d9a756]/45 bg-[#d9a756]/15 px-6 py-3 text-xs font-semibold tracking-wider text-[#f8e5b8] uppercase transition hover:bg-[#d9a756] hover:text-[#08070b]"
                    >
                      <MapPin className="h-4 w-4" />
                      Open in Google Maps
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                )}
              </div>

              <div className="glass-panel flex flex-col justify-center overflow-hidden rounded-3xl lg:col-span-6">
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
                  <div className="flex min-h-[260px] flex-col items-center justify-center p-8 text-center">
                    <PlayCircle className="h-12 w-12 text-[#d9a756]/60" />
                    <p className="mt-3 text-sm font-medium text-[#f6f1e9]">
                      Official Concert Teaser
                    </p>
                    <p className="mt-1 text-xs text-[#a69ea9]">
                      Add a YouTube or Vimeo link from the Admin Panel to display
                      your promo video here.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 6: GALLERY (OPTIONAL — ONLY SHOWN IF ITEMS EXIST)
        ================================================================ */}
        {config.showGallerySection && mediaItems.length > 0 && (
          <section
            id="gallery"
            className="border-t border-white/10 px-6 py-20"
          >
            <div className="mx-auto max-w-6xl">
              <div className="mb-12 text-center">
                <p className="text-xs font-semibold tracking-[0.25em] text-[#d9a756] uppercase">
                  Moments &amp; Highlights
                </p>
                <h2 className="font-display mt-2 text-4xl font-semibold text-[#f8e5b8] md:text-5xl">
                  Gallery
                </h2>
              </div>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {mediaItems.map((item) => (
                  <div
                    key={item.id}
                    className="glass-panel overflow-hidden rounded-3xl"
                  >
                    {item.type === "video" ? (
                      <div className="aspect-video w-full bg-black">
                        <iframe
                          src={item.url}
                          title={item.title}
                          className="h-full w-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          referrerPolicy="strict-origin-when-cross-origin"
                        />
                      </div>
                    ) : (
                      <div className="relative aspect-[4/3] w-full bg-black/50">
                        <Image
                          src={item.url}
                          alt={item.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="p-5">
                      <h3 className="font-medium text-[#f6f1e9]">
                        {item.title}
                      </h3>
                      {item.caption && (
                        <p className="mt-1 text-xs text-[#a69ea9]">
                          {item.caption}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      {/* ================================================================
          FOOTER & CONTACT
      ================================================================ */}
      <footer
        id="contact"
        className="border-t border-white/10 bg-black/40 px-6 py-16"
      >
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-md">
            {useSinhalaIsiTitle ? (
              <h3 className="py-1">
                <span className="sr-only">{config.concertTitle}</span>
                <span
                  aria-hidden="true"
                  className="sinhala-gold-title block py-1 text-4xl leading-[1.2]"
                >
                  {ADARETA_MATHAKAYAK_ISI}
                </span>
              </h3>
            ) : (
              <h3 className="font-display text-3xl font-semibold text-[#f8e5b8]">
                {config.concertTitle}
              </h3>
            )}
            <p className="mt-2 text-sm text-[#a69ea9]">{config.tagline}</p>
            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-5 py-2 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
              >
                Chat on WhatsApp
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          <div className="space-y-3 text-sm text-[#d2c8d5]">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#d9a756] uppercase">
              Contact &amp; Inquiries
            </p>
            {config.contactEmail && (
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#d9a756]" />
                {config.contactEmail}
              </p>
            )}
            {config.contactPhone && (
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#d9a756]" />
                {config.contactPhone}
              </p>
            )}
            <div className="flex flex-wrap gap-4 pt-2 text-xs text-[#f0cf90]">
              {config.instagramUrl && (
                <a
                  href={config.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Instagram
                </a>
              )}
              {config.facebookUrl && (
                <a
                  href={config.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Facebook
                </a>
              )}
              {config.youtubeUrl && (
                <a
                  href={config.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  YouTube
                </a>
              )}
              {config.tiktokUrl && (
                <a
                  href={config.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  TikTok
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-12 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#7c7480] sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {config.concertTitle}. All rights
            reserved.
          </p>
          <Link href="/admin" className="transition hover:text-[#d9a756]">
            Admin Panel
          </Link>
        </div>
      </footer>
    </div>
  );
}
