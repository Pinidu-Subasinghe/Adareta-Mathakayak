import "server-only";
import { asc, desc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import {
  artists,
  concertConfig,
  mediaItems,
  ticketPrices,
  type ArtistRecord,
  type ConcertConfigRecord,
  type MediaItemRecord,
  type TicketPriceRecord,
} from "@/db/schema";
import { isDatabaseConfigured } from "@/lib/env";

export interface PublicHomeData {
  config: ConcertConfigRecord;
  artists: ArtistRecord[];
  ticketPrices: TicketPriceRecord[];
  mediaItems: MediaItemRecord[];
}

export const DEFAULT_CONCERT_CONFIG: ConcertConfigRecord = {
  id: "default",
  badgeText: "Colombo Grand Musical Evening",
  concertTitle: "Adareta Mathakayak",
  tagline: "Live in Concert — An Unforgettable Musical Evening",
  heroDescription:
    "Experience timeless Sri Lankan melodies, live orchestration, and iconic vocalists under one roof.",
  heroImageUrl: null,
  showCountdown: true,
  eventDateTime: new Date("2026-12-20T18:30:00+05:30"),
  gatesOpenTime: "5:30 PM",
  eventStatusLabel: "Tickets On Sale",
  ticketsMinistryUrl: "https://ticketsministry.com",
  ticketsButtonLabel: "Buy Tickets on Tickets Ministry",
  ticketsSectionNote:
    "Official online tickets are sold securely via Tickets Ministry. Select your category below to book.",
  venueName: "Nelum Pokuna Outdoor Arena",
  venueAddress: "Colombo 07, Sri Lanka",
  venueNotes:
    "Ample parking available. Gates open 1 hour prior to showtime.",
  venueMapUrl: null,
  teaserVideoEmbedUrl: null,
  contactEmail: "info@adaretamathakayak.lk",
  contactPhone: "+94 77 000 0000",
  contactNumbers: [{ name: "Event Coordinator", phone: "+94 77 000 0000" }],
  whatsappNumber: "+94770000000",
  instagramUrl: null,
  facebookUrl: null,
  youtubeUrl: null,
  tiktokUrl: null,
  showLineupSection: true,
  showGallerySection: true,
  updatedAt: new Date(),
};

export async function getPublicHomeData(): Promise<PublicHomeData> {
  if (!isDatabaseConfigured()) {
    return {
      config: DEFAULT_CONCERT_CONFIG,
      artists: [],
      ticketPrices: [],
      mediaItems: [],
    };
  }

  try {
    const db = getDb();
    const [configRows, artistRows, priceRows, mediaRows] = await Promise.all([
      db
        .select()
        .from(concertConfig)
        .where(eq(concertConfig.id, "default"))
        .limit(1),
      db
        .select()
        .from(artists)
        .where(eq(artists.isVisible, true))
        .orderBy(desc(artists.isHeadliner), asc(artists.displayOrder)),
      db
        .select()
        .from(ticketPrices)
        .where(eq(ticketPrices.isVisible, true))
        .orderBy(asc(ticketPrices.displayOrder), asc(ticketPrices.priceLkr)),
      db
        .select()
        .from(mediaItems)
        .where(eq(mediaItems.isVisible, true))
        .orderBy(asc(mediaItems.displayOrder), desc(mediaItems.createdAt)),
    ]);

    return {
      config: configRows[0] ?? DEFAULT_CONCERT_CONFIG,
      artists: artistRows,
      ticketPrices: priceRows,
      mediaItems: mediaRows,
    };
  } catch (error) {
    console.error("Failed to load concert homepage data:", error);
    return {
      config: DEFAULT_CONCERT_CONFIG,
      artists: [],
      ticketPrices: [],
      mediaItems: [],
    };
  }
}
