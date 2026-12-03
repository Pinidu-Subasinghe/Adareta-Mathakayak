import {
  pgTable,
  text,
  timestamp,
  boolean,
  integer,
  uuid,
  jsonb,
  index,
} from "drizzle-orm/pg-core";

// ============================================================================
// 1. Better Auth Core Tables (with RBAC role field)
// ============================================================================

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  role: text("role", { enum: ["user", "admin"] })
    .notNull()
    .default("user"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const session = pgTable(
  "session",
  {
    id: text("id").primaryKey(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    token: text("token").notNull().unique(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
  },
  (table) => [index("session_user_id_idx").on(table.userId)]
);

export const account = pgTable(
  "account",
  {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: timestamp("access_token_expires_at", {
      withTimezone: true,
    }),
    refreshTokenExpiresAt: timestamp("refresh_token_expires_at", {
      withTimezone: true,
    }),
    scope: text("scope"),
    password: text("password"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("account_user_id_idx").on(table.userId)]
);

export const verification = pgTable(
  "verification",
  {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
  },
  (table) => [index("verification_identifier_idx").on(table.identifier)]
);

// ============================================================================
// 2. Single-Page Concert Website Content (100% Editable via Admin Panel)
// ============================================================================

export interface ContactPerson {
  name: string;
  phone: string;
}

export const concertConfig = pgTable("concert_config", {
  id: text("id").primaryKey().default("default"),

  // Hero Section
  badgeText: text("badge_text").notNull().default("Live Musical Evening"),
  concertTitle: text("concert_title").notNull().default("Adareta Mathakayak"),
  tagline: text("tagline")
    .notNull()
    .default("Live in Concert — An Unforgettable Musical Evening"),
  heroDescription: text("hero_description")
    .notNull()
    .default(
      "Experience timeless Sri Lankan melodies, live orchestration, and iconic vocalists under one roof."
    ),
  heroImageUrl: text("hero_image_url"),

  // Countdown + Date & Time Section
  showCountdown: boolean("show_countdown").notNull().default(true),
  eventDateTime: timestamp("event_date_time", { withTimezone: true })
    .notNull()
    .default(new Date("2026-12-20T18:30:00+05:30")),
  gatesOpenTime: text("gates_open_time").default("5:30 PM"),
  eventStatusLabel: text("event_status_label").default("Tickets On Sale"),

  // Tickets Ministry External Link
  ticketsMinistryUrl: text("tickets_ministry_url"),
  ticketsButtonLabel: text("tickets_button_label")
    .notNull()
    .default("Buy Tickets on Tickets Ministry"),
  ticketsSectionNote: text("tickets_section_note")
    .notNull()
    .default(
      "Official online tickets are sold exclusively via Tickets Ministry."
    ),

  // Venue / Location Section
  venueName: text("venue_name")
    .notNull()
    .default("Nelum Pokuna Outdoor Arena"),
  venueAddress: text("venue_address").default("Colombo 07, Sri Lanka"),
  venueNotes: text("venue_notes").default(
    "Ample parking available. Please arrive 30 minutes before showtime."
  ),
  venueMapUrl: text("venue_map_url"),
  teaserVideoEmbedUrl: text("teaser_video_embed_url"),

  // Contact & Social Links
  contactEmail: text("contact_email"),
  contactPhone: text("contact_phone"),
  contactNumbers: jsonb("contact_numbers")
    .$type<ContactPerson[]>()
    .notNull()
    .default([]),
  whatsappNumber: text("whatsapp_number"),
  instagramUrl: text("instagram_url"),
  facebookUrl: text("facebook_url"),
  youtubeUrl: text("youtube_url"),
  tiktokUrl: text("tiktok_url"),

  // Optional Section Toggles
  showLineupSection: boolean("show_lineup_section").notNull().default(true),
  showGallerySection: boolean("show_gallery_section").notNull().default(true),

  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const artists = pgTable(
  "artists",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: text("name").notNull(),
    role: text("role").notNull().default("Featured Artist"),
    bio: text("bio"),
    imageUrl: text("image_url"),
    instagramUrl: text("instagram_url"),
    youtubeUrl: text("youtube_url"),
    isHeadliner: boolean("is_headliner").notNull().default(false),
    displayOrder: integer("display_order").notNull().default(0),
    isVisible: boolean("is_visible").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("artists_order_idx").on(table.displayOrder)]
);

export const ticketPrices = pgTable(
  "ticket_prices",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: text("name").notNull(),
    subtitle: text("subtitle"),
    priceLkr: integer("price_lkr").notNull(),
    perks: jsonb("perks").$type<string[]>().notNull().default([]),
    status: text("status", {
      enum: ["available", "limited", "sold_out", "coming_soon"],
    })
      .notNull()
      .default("available"),
    customTicketUrl: text("custom_ticket_url"),
    cardTheme: text("card_theme", {
      enum: [
        "auto",
        "pearl_blossom",
        "blush_rose",
        "champagne_rose",
        "deep_velvet",
        "imperial_gold",
      ],
    })
      .notNull()
      .default("auto"),
    isHighlighted: boolean("is_highlighted").notNull().default(false),
    displayOrder: integer("display_order").notNull().default(0),
    isVisible: boolean("is_visible").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("ticket_prices_order_idx").on(table.displayOrder)]
);

export const mediaItems = pgTable(
  "media_items",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    title: text("title").notNull(),
    caption: text("caption"),
    type: text("type", { enum: ["image", "video"] }).notNull(),
    url: text("url").notNull(),
    cloudinaryPublicId: text("cloudinary_public_id"),
    displayOrder: integer("display_order").notNull().default(0),
    isVisible: boolean("is_visible").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("media_items_order_idx").on(table.displayOrder)]
);

// ============================================================================
// 3. Security Audit Trail (Tracks Admin Content Changes)
// ============================================================================

export const auditLogs = pgTable(
  "audit_logs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    actorId: text("actor_id").references(() => user.id, {
      onDelete: "set null",
    }),
    actorEmail: text("actor_email").notNull(),
    action: text("action").notNull(),
    entityType: text("entity_type").notNull(),
    entityId: text("entity_id"),
    ipAddress: text("ip_address"),
    details: jsonb("details").$type<Record<string, unknown>>(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("audit_logs_created_at_idx").on(table.createdAt)]
);

export type ConcertConfigRecord = typeof concertConfig.$inferSelect;
export type ArtistRecord = typeof artists.$inferSelect;
export type TicketPriceRecord = typeof ticketPrices.$inferSelect;
export type MediaItemRecord = typeof mediaItems.$inferSelect;
