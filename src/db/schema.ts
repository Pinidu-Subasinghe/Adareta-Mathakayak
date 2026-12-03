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
// 2. Concert Website Content & Admin Control Panel Tables
// ============================================================================

export const siteSettings = pgTable("site_settings", {
  id: text("id").primaryKey().default("default"),
  concertTitle: text("concert_title").notNull().default("Adareta Mathakayak"),
  tagline: text("tagline")
    .notNull()
    .default("Live in Concert — An Unforgettable Musical Evening"),
  heroDescription: text("hero_description")
    .notNull()
    .default(
      "Experience the magic of timeless Sri Lankan melodies, live orchestra, and iconic artists under one roof."
    ),
  heroImageUrl: text("hero_image_url"),
  heroVideoUrl: text("hero_video_url"),
  contactEmail: text("contact_email"),
  contactPhone: text("contact_phone"),
  whatsappNumber: text("whatsapp_number"),
  instagramUrl: text("instagram_url"),
  facebookUrl: text("facebook_url"),
  youtubeUrl: text("youtube_url"),
  tiktokUrl: text("tiktok_url"),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const events = pgTable(
  "events",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    title: text("title").notNull(),
    slug: text("slug").notNull().unique(),
    subtitle: text("subtitle"),
    description: text("description").notNull(),
    eventDate: timestamp("event_date", { withTimezone: true }).notNull(),
    gatesOpenTime: text("gates_open_time"),
    venueName: text("venue_name").notNull(),
    venueAddress: text("venue_address"),
    venueMapUrl: text("venue_map_url"),
    posterImageUrl: text("poster_image_url"),
    teaserVideoEmbedUrl: text("teaser_video_embed_url"),
    status: text("status", {
      enum: ["draft", "published", "sold_out", "completed"],
    })
      .notNull()
      .default("draft"),
    isFeatured: boolean("is_featured").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("events_status_idx").on(table.status),
    index("events_date_idx").on(table.eventDate),
  ]
);

export const artists = pgTable(
  "artists",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    eventId: uuid("event_id").references(() => events.id, {
      onDelete: "set null",
    }),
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

export const ticketTiers = pgTable(
  "ticket_tiers",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    eventId: uuid("event_id").references(() => events.id, {
      onDelete: "cascade",
    }),
    name: text("name").notNull(),
    category: text("category", {
      enum: ["general", "couple", "vip", "vvip", "group"],
    })
      .notNull()
      .default("general"),
    admitsCount: integer("admits_count").notNull().default(1),
    description: text("description"),
    perks: jsonb("perks").$type<string[]>().notNull().default([]),

    // Pricing (stored in whole LKR)
    priceLkr: integer("price_lkr").notNull(),
    atGatePriceLkr: integer("at_gate_price_lkr"),

    // Split Inventory Quotas (Online Book vs Physical Outlets vs At-Gate)
    onlineQuota: integer("online_quota").notNull().default(0),
    onlineSold: integer("online_sold").notNull().default(0),
    physicalOutletQuota: integer("physical_outlet_quota").notNull().default(0),
    atGateQuota: integer("at_gate_quota").notNull().default(0),
    onlineBookRange: text("online_book_range"),

    // Sales Channels & Operational Notes
    availableOnline: boolean("available_online").notNull().default(true),
    availableAtGate: boolean("available_at_gate").notNull().default(true),
    physicalOutletsInfo: text("physical_outlets_info"),
    gateRedemptionNote: text("gate_redemption_note"),

    // Refund Policy
    refundPolicy: text("refund_policy", {
      enum: ["event_cancel_only", "partial_before_cutoff", "non_refundable"],
    })
      .notNull()
      .default("event_cancel_only"),
    refundPolicyNote: text("refund_policy_note"),

    status: text("status", {
      enum: ["coming_soon", "available", "limited", "sold_out"],
    })
      .notNull()
      .default("coming_soon"),
    bookingNote: text("booking_note"),
    displayOrder: integer("display_order").notNull().default(0),
    isVisible: boolean("is_visible").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("ticket_tiers_order_idx").on(table.displayOrder)]
);

export const ticketBookings = pgTable(
  "ticket_bookings",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    // Cryptographically random non-sequential code (e.g. AM-7K4P-92XQ)
    bookingCode: text("booking_code").notNull().unique(),
    eventId: uuid("event_id").references(() => events.id, {
      onDelete: "set null",
    }),
    ticketTierId: uuid("ticket_tier_id")
      .notNull()
      .references(() => ticketTiers.id, { onDelete: "restrict" }),
    quantity: integer("quantity").notNull().default(1),
    unitPriceLkr: integer("unit_price_lkr").notNull(),
    totalAmountLkr: integer("total_amount_lkr").notNull(),

    salesChannel: text("sales_channel", {
      enum: ["online", "physical_outlet", "at_gate"],
    })
      .notNull()
      .default("online"),

    // Buyer Details (strictly admin-only, never exposed publicly)
    buyerName: text("buyer_name").notNull(),
    buyerEmail: text("buyer_email"),
    buyerPhone: text("buyer_phone").notNull(),
    buyerNic: text("buyer_nic"),

    // Payment State (supports manual bank transfer now + PayHere/Stripe later)
    paymentStatus: text("payment_status", {
      enum: [
        "pending",
        "paid",
        "failed",
        "refund_requested",
        "refunded",
        "cancelled",
      ],
    })
      .notNull()
      .default("pending"),
    paymentMethod: text("payment_method", {
      enum: [
        "bank_transfer",
        "payhere",
        "stripe",
        "cash_outlet",
        "cash_gate",
      ],
    })
      .notNull()
      .default("bank_transfer"),
    paymentReference: text("payment_reference"),

    // Gate Counter Physical Ticket Handover & Check-In
    redemptionStatus: text("redemption_status", {
      enum: ["not_redeemed", "physical_issued", "checked_in", "voided"],
    })
      .notNull()
      .default("not_redeemed"),
    physicalTicketSerial: text("physical_ticket_serial"),
    redeemedAt: timestamp("redeemed_at", { withTimezone: true }),
    redeemedByAdminId: text("redeemed_by_admin_id").references(() => user.id, {
      onDelete: "set null",
    }),

    // Refund Workflow
    refundReason: text("refund_reason"),
    refundAmountLkr: integer("refund_amount_lkr"),
    refundRequestedAt: timestamp("refund_requested_at", { withTimezone: true }),
    refundProcessedAt: timestamp("refund_processed_at", { withTimezone: true }),
    refundProcessedByAdminId: text("refund_processed_by_admin_id").references(
      () => user.id,
      { onDelete: "set null" }
    ),

    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("ticket_bookings_tier_idx").on(table.ticketTierId),
    index("ticket_bookings_payment_status_idx").on(table.paymentStatus),
    index("ticket_bookings_redemption_idx").on(table.redemptionStatus),
  ]
);

export const mediaItems = pgTable(
  "media_items",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    eventId: uuid("event_id").references(() => events.id, {
      onDelete: "set null",
    }),
    title: text("title").notNull(),
    caption: text("caption"),
    type: text("type", { enum: ["image", "video"] }).notNull(),
    url: text("url").notNull(),
    thumbnailUrl: text("thumbnail_url"),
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
// 3. Security Audit Trail (Tracks all Admin Panel mutations)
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

export type EventRecord = typeof events.$inferSelect;
export type ArtistRecord = typeof artists.$inferSelect;
export type TicketTierRecord = typeof ticketTiers.$inferSelect;
export type TicketBookingRecord = typeof ticketBookings.$inferSelect;
export type MediaItemRecord = typeof mediaItems.$inferSelect;
export type SiteSettingsRecord = typeof siteSettings.$inferSelect;
