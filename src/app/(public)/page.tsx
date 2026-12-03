import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  Clock,
  ExternalLink,
  MapPin,
  Mic2,
  Music2,
  Phone,
  PlayCircle,
  Sparkles,
  Ticket,
  CheckCircle2,
  Mail,
} from "lucide-react";
import { getPublicConcertData } from "@/lib/public-data";
import { formatLkr } from "@/lib/utils";

export const dynamic = "force-dynamic";

function statusLabel(status: string) {
  switch (status) {
    case "available":
      return { text: "Available", cls: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30" };
    case "limited":
      return { text: "Limited Seats", cls: "bg-amber-500/15 text-amber-300 border-amber-500/30" };
    case "sold_out":
      return { text: "Sold Out", cls: "bg-rose-500/15 text-rose-300 border-rose-500/30" };
    default:
      return { text: "Coming Soon", cls: "bg-[#d9a756]/15 text-[#f0cf90] border-[#d9a756]/30" };
  }
}

export default async function HomePage() {
  const data = await getPublicConcertData();
  const { settings, featuredEvent, events, artists, ticketTiers, mediaItems, isLiveDb } =
    data;

  const formattedEventDate = featuredEvent
    ? new Intl.DateTimeFormat("en-LK", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(new Date(featuredEvent.eventDate))
    : null;

  const formattedEventTime = featuredEvent
    ? new Intl.DateTimeFormat("en-LK", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }).format(new Date(featuredEvent.eventDate))
    : null;

  const whatsappHref = settings.whatsappNumber
    ? `https://wa.me/${settings.whatsappNumber.replace(/[^\d]/g, "")}?text=${encodeURIComponent(
        `Hi! I would like ticket details for ${settings.concertTitle}.`
      )}`
    : null;

  return (
    <div className="relative min-h-screen bg-[#08070b] text-[#f6f1e9]">
      {/* Ambient Stage Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-48 left-1/2 h-[540px] w-[780px] -translate-x-1/2 rounded-full bg-[#9f2c48]/20 blur-[140px]" />
        <div className="absolute top-[35%] -right-40 h-[460px] w-[460px] rounded-full bg-[#d9a756]/12 blur-[130px]" />
        <div className="absolute bottom-0 -left-40 h-[420px] w-[420px] rounded-full bg-[#7a2840]/15 blur-[130px]" />
      </div>

      {/* Preview Mode Notice (only shown in development before Neon DB is connected) */}
      {!isLiveDb && process.env.NODE_ENV !== "production" && (
        <div className="border-b border-amber-500/25 bg-amber-500/10 px-4 py-2 text-center text-xs text-amber-200">
          Preview Mode: Add your Neon <code className="rounded bg-black/40 px-1.5 py-0.5">DATABASE_URL</code> to{" "}
          <code className="rounded bg-black/40 px-1.5 py-0.5">.env</code>, run{" "}
          <code className="rounded bg-black/40 px-1.5 py-0.5">npm run db:push</code> &amp;{" "}
          <code className="rounded bg-black/40 px-1.5 py-0.5">npm run seed:admin</code> to manage live content from{" "}
          <Link href="/admin" className="underline hover:text-white">
            /admin
          </Link>
          .
        </div>
      )}

      {/* Navigation */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#08070b]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d9a756]/40 bg-[#d9a756]/10 text-[#f0cf90]">
              <Music2 className="h-4 w-4" />
            </span>
            <div>
              <span className="font-display block text-xl font-semibold tracking-wide text-[#f8e5b8]">
                {settings.concertTitle}
              </span>
              <span className="block text-[10px] tracking-[0.25em] text-[#a69ea9] uppercase">
                Live in Concert
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-[#d2c8d5] md:flex">
            <a href="#event" className="transition hover:text-[#f0cf90]">
              Event
            </a>
            <a href="#lineup" className="transition hover:text-[#f0cf90]">
              Lineup
            </a>
            <a href="#tickets" className="transition hover:text-[#f0cf90]">
              Tickets
            </a>
            <a href="#gallery" className="transition hover:text-[#f0cf90]">
              Gallery
            </a>
            <a href="#contact" className="transition hover:text-[#f0cf90]">
              Contact
            </a>
          </nav>

          <a
            href="#tickets"
            className="rounded-full border border-[#d9a756]/50 bg-[#d9a756]/15 px-5 py-2 text-xs font-semibold tracking-wider text-[#f8e5b8] uppercase transition hover:bg-[#d9a756] hover:text-[#08070b]"
          >
            Tickets Info
          </a>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden px-6 pt-20 pb-24 md:pt-28 md:pb-32">
          <div className="mx-auto max-w-6xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d9a756]/30 bg-[#d9a756]/10 px-4 py-1.5 text-xs font-medium tracking-[0.2em] text-[#f0cf90] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              {featuredEvent?.subtitle || "Live Musical Experience"}
            </div>

            <h1 className="font-display gold-gradient-text mx-auto max-w-4xl text-5xl leading-[1.06] font-semibold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
              {settings.concertTitle}
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-lg font-medium text-[#e4d9e8] md:text-xl">
              {settings.tagline}
            </p>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#a69ea9] md:text-base">
              {settings.heroDescription}
            </p>

            {/* Quick Event Meta Strip */}
            {featuredEvent && (
              <div className="mx-auto mt-9 flex flex-wrap items-center justify-center gap-4 text-sm text-[#e8dfd4]">
                <span className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-2">
                  <Calendar className="h-4 w-4 text-[#d9a756]" />
                  {formattedEventDate}
                </span>
                <span className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-2">
                  <Clock className="h-4 w-4 text-[#d9a756]" />
                  {formattedEventTime}
                  {featuredEvent.gatesOpenTime
                    ? ` · Gates ${featuredEvent.gatesOpenTime}`
                    : ""}
                </span>
                <span className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-2">
                  <MapPin className="h-4 w-4 text-[#d9a756]" />
                  {featuredEvent.venueName}
                </span>
              </div>
            )}

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#tickets"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#d9a756] to-[#c48d3a] px-8 py-3.5 text-sm font-semibold text-[#08070b] shadow-lg shadow-[#d9a756]/20 transition hover:brightness-110"
              >
                <Ticket className="h-4 w-4" />
                Explore Ticket Tiers
              </a>
              <a
                href="#lineup"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-8 py-3.5 text-sm font-semibold text-[#f6f1e9] transition hover:border-[#d9a756]/40 hover:bg-white/10"
              >
                <Mic2 className="h-4 w-4 text-[#d9a756]" />
                View Artist Lineup
              </a>
            </div>

            {settings.heroImageUrl && (
              <div className="relative mx-auto mt-14 aspect-[21/9] max-w-5xl overflow-hidden rounded-3xl border border-[#d9a756]/25 shadow-2xl">
                <Image
                  src={settings.heroImageUrl}
                  alt={settings.concertTitle}
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08070b]/80 via-transparent to-transparent" />
              </div>
            )}
          </div>
        </section>

        {/* Featured Event Details */}
        {featuredEvent && (
          <section id="event" className="border-t border-white/10 px-6 py-20">
            <div className="mx-auto max-w-6xl">
              <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div>
                  <p className="text-xs font-semibold tracking-[0.25em] text-[#d9a756] uppercase">
                    Concert Details
                  </p>
                  <h2 className="font-display mt-2 text-4xl font-semibold text-[#f8e5b8] md:text-5xl">
                    {featuredEvent.title}
                  </h2>
                </div>
                {featuredEvent.venueMapUrl && (
                  <a
                    href={featuredEvent.venueMapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-[#f0cf90] transition hover:underline"
                  >
                    <MapPin className="h-4 w-4" />
                    Open Venue Map
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <div className="grid gap-8 lg:grid-cols-12">
                <div className="glass-panel rounded-3xl p-8 lg:col-span-7">
                  <p className="leading-relaxed text-[#d9d0dc]">
                    {featuredEvent.description}
                  </p>

                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                      <span className="text-xs tracking-wider text-[#a69ea9] uppercase">
                        Date &amp; Showtime
                      </span>
                      <p className="mt-1 font-medium text-[#f6f1e9]">
                        {formattedEventDate}
                      </p>
                      <p className="text-sm text-[#f0cf90]">
                        {formattedEventTime}
                        {featuredEvent.gatesOpenTime
                          ? ` (Gates open ${featuredEvent.gatesOpenTime})`
                          : ""}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                      <span className="text-xs tracking-wider text-[#a69ea9] uppercase">
                        Venue
                      </span>
                      <p className="mt-1 font-medium text-[#f6f1e9]">
                        {featuredEvent.venueName}
                      </p>
                      {featuredEvent.venueAddress && (
                        <p className="text-sm text-[#a69ea9]">
                          {featuredEvent.venueAddress}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="glass-panel flex flex-col justify-center overflow-hidden rounded-3xl lg:col-span-5">
                  {featuredEvent.teaserVideoEmbedUrl ? (
                    <div className="aspect-video w-full">
                      <iframe
                        src={featuredEvent.teaserVideoEmbedUrl}
                        title={`${featuredEvent.title} Teaser`}
                        className="h-full w-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        referrerPolicy="strict-origin-when-cross-origin"
                      />
                    </div>
                  ) : featuredEvent.posterImageUrl ? (
                    <div className="relative aspect-[4/3] w-full">
                      <Image
                        src={featuredEvent.posterImageUrl}
                        alt={featuredEvent.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="flex min-h-[260px] flex-col items-center justify-center p-8 text-center">
                      <PlayCircle className="h-12 w-12 text-[#d9a756]/70" />
                      <p className="mt-3 text-sm font-medium text-[#f6f1e9]">
                        Official Poster &amp; Teaser Coming Soon
                      </p>
                      <p className="mt-1 text-xs text-[#a69ea9]">
                        Upload concert posters or add a YouTube teaser link from the Admin Panel.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {events.length > 1 && (
                <div className="mt-10 grid gap-4 md:grid-cols-2">
                  {events.slice(1).map((ev) => (
                    <div
                      key={ev.id}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-2xl font-semibold text-[#f8e5b8]">
                          {ev.title}
                        </h3>
                        <span className="rounded-full border border-white/15 px-3 py-0.5 text-xs uppercase text-[#d2c8d5]">
                          {ev.status.replace("_", " ")}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-[#a69ea9]">
                        {ev.venueName} ·{" "}
                        {new Intl.DateTimeFormat("en-LK", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        }).format(new Date(ev.eventDate))}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* Artist Lineup Section */}
        <section id="lineup" className="border-t border-white/10 px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 text-center">
              <p className="text-xs font-semibold tracking-[0.25em] text-[#d9a756] uppercase">
                Performing Live
              </p>
              <h2 className="font-display mt-2 text-4xl font-semibold text-[#f8e5b8] md:text-5xl">
                Artist Lineup
              </h2>
            </div>

            {artists.length === 0 ? (
              <div className="glass-panel rounded-3xl p-12 text-center text-[#a69ea9]">
                Artist lineup will be announced shortly.
              </div>
            ) : (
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
            )}
          </div>
        </section>

        {/* Ticket Tiers Section */}
        <section id="tickets" className="border-t border-white/10 px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 text-center">
              <p className="text-xs font-semibold tracking-[0.25em] text-[#d9a756] uppercase">
                Passes &amp; Seating
              </p>
              <h2 className="font-display mt-2 text-4xl font-semibold text-[#f8e5b8] md:text-5xl">
                Ticket Information
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-[#a69ea9]">
                Online card payments are launching soon. Explore ticket categories and reach out to our team for early inquiries.
              </p>
            </div>

            {ticketTiers.length === 0 ? (
              <div className="glass-panel rounded-3xl p-12 text-center text-[#a69ea9]">
                Ticket categories will be released soon.
              </div>
            ) : (
              <>
                <div className="grid gap-6 md:grid-cols-3">
                  {ticketTiers.map((tier) => {
                    const badge = statusLabel(tier.status);
                    const onlineRemaining =
                      tier.onlineQuota > 0
                        ? Math.max(0, tier.onlineQuota - tier.onlineSold)
                        : null;

                    return (
                      <div
                        key={tier.id}
                        className="glass-panel flex flex-col justify-between rounded-3xl p-7 transition hover:border-[#d9a756]/45"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-full border border-[#d9a756]/30 bg-[#d9a756]/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#f0cf90] uppercase">
                              {tier.category} · Admits {tier.admitsCount}
                            </span>
                            <span
                              className={`rounded-full border px-3 py-0.5 text-[11px] font-medium ${badge.cls}`}
                            >
                              {badge.text}
                            </span>
                          </div>

                          <h3 className="font-display mt-3 text-2xl font-semibold text-[#f8e5b8]">
                            {tier.name}
                          </h3>

                          <div className="mt-3 flex items-baseline gap-2.5">
                            <p className="text-3xl font-bold tracking-tight text-white">
                              {formatLkr(tier.priceLkr)}
                            </p>
                            <span className="text-xs text-[#a69ea9]">
                              Online / Pre-sale
                            </span>
                          </div>

                          {tier.atGatePriceLkr !== null && (
                            <p className="mt-1 text-xs text-[#d2c8d5]">
                              At-Gate Price:{" "}
                              <span className="font-semibold text-[#f0cf90]">
                                {formatLkr(tier.atGatePriceLkr)}
                              </span>
                            </p>
                          )}

                          {tier.description && (
                            <p className="mt-3 text-sm text-[#a69ea9]">
                              {tier.description}
                            </p>
                          )}

                          {tier.perks && tier.perks.length > 0 && (
                            <ul className="mt-5 space-y-2.5 text-sm text-[#dfd6e3]">
                              {tier.perks.map((perk, idx) => (
                                <li
                                  key={idx}
                                  className="flex items-start gap-2.5"
                                >
                                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d9a756]" />
                                  <span>{perk}</span>
                                </li>
                              ))}
                            </ul>
                          )}

                          <div className="mt-5 flex flex-wrap gap-1.5 text-[11px] text-[#c9bfd0]">
                            {tier.availableOnline && (
                              <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5">
                                Online
                                {onlineRemaining !== null &&
                                tier.status === "limited"
                                  ? ` (${onlineRemaining} left)`
                                  : ""}
                              </span>
                            )}
                            {tier.availableAtGate && (
                              <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5">
                                At Gate
                              </span>
                            )}
                            {tier.physicalOutletsInfo && (
                              <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5">
                                Outlets Available
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="mt-7 border-t border-white/10 pt-5">
                          {tier.bookingNote && (
                            <p className="mb-3 text-xs text-[#a69ea9]">
                              {tier.bookingNote}
                            </p>
                          )}
                          {whatsappHref && tier.status !== "sold_out" ? (
                            <a
                              href={whatsappHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex w-full items-center justify-center gap-2 rounded-full border border-[#d9a756]/45 bg-[#d9a756]/15 px-4 py-2.5 text-xs font-semibold tracking-wider text-[#f8e5b8] uppercase transition hover:bg-[#d9a756] hover:text-[#08070b]"
                            >
                              Inquire via WhatsApp
                            </a>
                          ) : (
                            <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-center text-xs font-medium text-[#a69ea9]">
                              {tier.status === "sold_out"
                                ? "Sold Out"
                                : "Online Ticketing Coming Soon"}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Gate Handover & Refund Policy Transparency Box */}
                <div className="glass-panel mt-8 grid gap-6 rounded-3xl p-6 md:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.2em] text-[#d9a756] uppercase">
                      At-Gate Physical Ticket Collection
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#d2c8d5]">
                      {ticketTiers[0]?.gateRedemptionNote ||
                        "Online bookings are issued from a dedicated online ticket allocation. Bring your Booking Code & NIC to the Online Counter at the venue gate on event day to collect your physical ticket."}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-[0.2em] text-[#d9a756] uppercase">
                      Refund &amp; Cancellation Policy
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#d2c8d5]">
                      {ticketTiers[0]?.refundPolicyNote ||
                        "All tickets are non-refundable unless the concert is cancelled or rescheduled by the organizers. Approved refunds void the original booking code immediately."}
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>
        </section>

        {/* Gallery & Video Highlights */}
        <section id="gallery" className="border-t border-white/10 px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 text-center">
              <p className="text-xs font-semibold tracking-[0.25em] text-[#d9a756] uppercase">
                Memories &amp; Highlights
              </p>
              <h2 className="font-display mt-2 text-4xl font-semibold text-[#f8e5b8] md:text-5xl">
                Photo &amp; Video Gallery
              </h2>
            </div>

            {mediaItems.length === 0 ? (
              <div className="glass-panel rounded-3xl p-12 text-center text-[#a69ea9]">
                Concert photos and highlight reels will appear here once uploaded via the Admin Control Panel.
              </div>
            ) : (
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
            )}
          </div>
        </section>
      </main>

      {/* Footer / Contact */}
      <footer
        id="contact"
        className="border-t border-white/10 bg-black/40 px-6 py-16"
      >
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-md">
            <h3 className="font-display text-3xl font-semibold text-[#f8e5b8]">
              {settings.concertTitle}
            </h3>
            <p className="mt-2 text-sm text-[#a69ea9]">{settings.tagline}</p>
          </div>

          <div className="space-y-3 text-sm text-[#d2c8d5]">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#d9a756] uppercase">
              Contact &amp; Inquiries
            </p>
            {settings.contactEmail && (
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#d9a756]" />
                {settings.contactEmail}
              </p>
            )}
            {settings.contactPhone && (
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#d9a756]" />
                {settings.contactPhone}
              </p>
            )}
            <div className="flex flex-wrap gap-4 pt-2 text-xs text-[#f0cf90]">
              {settings.instagramUrl && (
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Instagram
                </a>
              )}
              {settings.facebookUrl && (
                <a
                  href={settings.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Facebook
                </a>
              )}
              {settings.youtubeUrl && (
                <a
                  href={settings.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  YouTube
                </a>
              )}
              {settings.tiktokUrl && (
                <a
                  href={settings.tiktokUrl}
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
            &copy; {new Date().getFullYear()} {settings.concertTitle}. All
            rights reserved.
          </p>
          <Link href="/admin" className="transition hover:text-[#d9a756]">
            Organizer Portal
          </Link>
        </div>
      </footer>
    </div>
  );
}
