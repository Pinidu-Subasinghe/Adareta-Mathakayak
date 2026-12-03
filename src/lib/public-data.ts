import "server-only";
import { asc, desc, eq, ne } from "drizzle-orm";
import { getDb } from "@/db";
import {
  artists,
  events,
  mediaItems,
  siteSettings,
  ticketTiers,
  type ArtistRecord,
  type EventRecord,
  type MediaItemRecord,
  type SiteSettingsRecord,
  type TicketTierRecord,
} from "@/db/schema";
import { isDatabaseConfigured } from "@/lib/env";

export interface PublicConcertData {
  isLiveDb: boolean;
  settings: SiteSettingsRecord;
  featuredEvent: EventRecord | null;
  events: EventRecord[];
  artists: ArtistRecord[];
  ticketTiers: TicketTierRecord[];
  mediaItems: MediaItemRecord[];
}

const DEFAULT_SETTINGS: SiteSettingsRecord = {
  id: "default",
  concertTitle: "Adareta Mathakayak",
  tagline: "Live in Concert — An Unforgettable Musical Evening",
  heroDescription:
    "Join us for a soulful celebration of timeless melodies, live orchestration, and unforgettable performances crafted to stay in your heart forever.",
  heroImageUrl: null,
  heroVideoUrl: null,
  contactEmail: "info@adaretamathakayak.lk",
  contactPhone: "+94 77 000 0000",
  whatsappNumber: "+94770000000",
  instagramUrl: null,
  facebookUrl: null,
  youtubeUrl: null,
  tiktokUrl: null,
  updatedAt: new Date(),
};

const PREVIEW_EVENT: EventRecord = {
  id: "00000000-0000-0000-0000-000000000001",
  title: "Adareta Mathakayak — Live in Concert",
  slug: "adareta-mathakayak-live",
  subtitle: "Colombo Grand Musical Evening",
  description:
    "An intimate, high-production live concert experience bringing together Sri Lanka's beloved vocalists and a full live orchestra. Manage every detail of this event directly from your Admin Control Panel.",
  eventDate: new Date("2026-12-20T18:30:00+05:30"),
  gatesOpenTime: "5:30 PM",
  venueName: "Nelum Pokuna Outdoor Arena",
  venueAddress: "Colombo 07, Sri Lanka",
  venueMapUrl: null,
  posterImageUrl: null,
  teaserVideoEmbedUrl: null,
  status: "published",
  isFeatured: true,
  createdAt: new Date(),
  updatedAt: new Date(),
};

const PREVIEW_ARTISTS: ArtistRecord[] = [
  {
    id: "00000000-0000-0000-0000-000000000101",
    eventId: PREVIEW_EVENT.id,
    name: "Headline Vocalist",
    role: "Main Vocalist",
    bio: "Add your real concert artists, high-resolution Cloudinary portraits, bios, and social links effortlessly through the Admin Control Panel.",
    imageUrl: null,
    instagramUrl: null,
    youtubeUrl: null,
    isHeadliner: true,
    displayOrder: 1,
    isVisible: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "00000000-0000-0000-0000-000000000102",
    eventId: PREVIEW_EVENT.id,
    name: "Guest Artist",
    role: "Special Appearance",
    bio: "Update artist order, headliner highlights, and visibility anytime without touching code.",
    imageUrl: null,
    instagramUrl: null,
    youtubeUrl: null,
    isHeadliner: false,
    displayOrder: 2,
    isVisible: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "00000000-0000-0000-0000-000000000103",
    eventId: PREVIEW_EVENT.id,
    name: "Live Symphony Band",
    role: "Live Backing Orchestra",
    bio: "Full acoustic and contemporary backing orchestra delivering rich concert-hall sound.",
    imageUrl: null,
    instagramUrl: null,
    youtubeUrl: null,
    isHeadliner: false,
    displayOrder: 3,
    isVisible: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

const PREVIEW_TICKETS: TicketTierRecord[] = [
  {
    id: "00000000-0000-0000-0000-000000000201",
    eventId: PREVIEW_EVENT.id,
    name: "General Standing",
    category: "general",
    admitsCount: 1,
    description: "Open arena access with full stage view and concert sound.",
    perks: ["General Arena Entry (1 Person)", "Food & Beverage Zone Access"],
    priceLkr: 3500,
    atGatePriceLkr: 4000,
    onlineQuota: 200,
    onlineSold: 0,
    physicalOutletQuota: 200,
    atGateQuota: 100,
    onlineBookRange: "Online Books #01–02 (GEN-0001 to GEN-0200)",
    availableOnline: true,
    availableAtGate: true,
    physicalOutletsInfo: "Authorized Ticket Outlets & At-Gate Counter",
    gateRedemptionNote:
      "Present your Booking Code & NIC at the Online Counter at the gate to collect your physical ticket.",
    refundPolicy: "event_cancel_only",
    refundPolicyNote:
      "Tickets are non-refundable unless the event is cancelled or rescheduled by the organizers.",
    status: "coming_soon",
    bookingNote: "Online payment integration launching soon",
    displayOrder: 1,
    isVisible: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "00000000-0000-0000-0000-000000000202",
    eventId: PREVIEW_EVENT.id,
    name: "Couple Pass",
    category: "couple",
    admitsCount: 2,
    description:
      "Specially curated romantic seating/zone pass admitting two guests together.",
    perks: [
      "Admits 2 Guests (Couple Entry)",
      "Dedicated Couple Zone Access",
      "Express Gate Check-In",
    ],
    priceLkr: 6500,
    atGatePriceLkr: 7500,
    onlineQuota: 100,
    onlineSold: 0,
    physicalOutletQuota: 50,
    atGateQuota: 30,
    onlineBookRange: "Online Book #03 (CPL-0001 to CPL-0100)",
    availableOnline: true,
    availableAtGate: true,
    physicalOutletsInfo: "Limited Couple passes available at authorized outlets",
    gateRedemptionNote:
      "Both guests check in together at the Online Counter with the Booking Code & NIC to collect the physical Couple ticket.",
    refundPolicy: "event_cancel_only",
    refundPolicyNote:
      "Tickets are non-refundable unless the event is cancelled or rescheduled by the organizers.",
    status: "coming_soon",
    bookingNote: "Online payment integration launching soon",
    displayOrder: 2,
    isVisible: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "00000000-0000-0000-0000-000000000203",
    eventId: PREVIEW_EVENT.id,
    name: "VIP Seated",
    category: "vip",
    admitsCount: 1,
    description: "Reserved premium seating close to the main stage.",
    perks: [
      "Reserved Front-Zone Seating (1 Person)",
      "Dedicated VIP Entrance",
      "Complimentary Refreshment",
    ],
    priceLkr: 10000,
    atGatePriceLkr: 12000,
    onlineQuota: 100,
    onlineSold: 0,
    physicalOutletQuota: 60,
    atGateQuota: 40,
    onlineBookRange: "Online Book #04 (VIP-0001 to VIP-0100)",
    availableOnline: true,
    availableAtGate: true,
    physicalOutletsInfo: "Authorized Ticket Outlets & VIP Hotline",
    gateRedemptionNote:
      "Collect your physical VIP pass at the VIP Online Counter using your Booking Code & NIC.",
    refundPolicy: "event_cancel_only",
    refundPolicyNote:
      "Tickets are non-refundable unless the event is cancelled or rescheduled by the organizers.",
    status: "coming_soon",
    bookingNote: "Online payment integration launching soon",
    displayOrder: 3,
    isVisible: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export async function getPublicConcertData(): Promise<PublicConcertData> {
  if (!isDatabaseConfigured()) {
    return {
      isLiveDb: false,
      settings: DEFAULT_SETTINGS,
      featuredEvent: PREVIEW_EVENT,
      events: [PREVIEW_EVENT],
      artists: PREVIEW_ARTISTS,
      ticketTiers: PREVIEW_TICKETS,
      mediaItems: [],
    };
  }

  try {
    const db = getDb();
    const [settingsRows, eventRows, artistRows, ticketRows, mediaRows] =
      await Promise.all([
        db
          .select()
          .from(siteSettings)
          .where(eq(siteSettings.id, "default"))
          .limit(1),
        db
          .select()
          .from(events)
          .where(ne(events.status, "draft"))
          .orderBy(desc(events.isFeatured), asc(events.eventDate)),
        db
          .select()
          .from(artists)
          .where(eq(artists.isVisible, true))
          .orderBy(desc(artists.isHeadliner), asc(artists.displayOrder)),
        db
          .select()
          .from(ticketTiers)
          .where(eq(ticketTiers.isVisible, true))
          .orderBy(asc(ticketTiers.displayOrder), asc(ticketTiers.priceLkr)),
        db
          .select()
          .from(mediaItems)
          .where(eq(mediaItems.isVisible, true))
          .orderBy(asc(mediaItems.displayOrder), desc(mediaItems.createdAt)),
      ]);

    return {
      isLiveDb: true,
      settings: settingsRows[0] ?? DEFAULT_SETTINGS,
      featuredEvent: eventRows[0] ?? null,
      events: eventRows,
      artists: artistRows,
      ticketTiers: ticketRows,
      mediaItems: mediaRows,
    };
  } catch (error) {
    console.error("Failed to fetch concert data from Neon DB:", error);
    return {
      isLiveDb: false,
      settings: DEFAULT_SETTINGS,
      featuredEvent: PREVIEW_EVENT,
      events: [PREVIEW_EVENT],
      artists: PREVIEW_ARTISTS,
      ticketTiers: PREVIEW_TICKETS,
      mediaItems: [],
    };
  }
}
