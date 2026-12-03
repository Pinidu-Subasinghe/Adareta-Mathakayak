"use server";

import crypto from "crypto";
import { revalidatePath } from "next/cache";
import { and, eq, sql } from "drizzle-orm";
import { getDb } from "@/db";
import {
  artists,
  events,
  mediaItems,
  siteSettings,
  ticketBookings,
  ticketTiers,
} from "@/db/schema";
import { logAdminAction, requireAdminAction } from "@/lib/auth-guard";
import { deleteCloudinaryAsset } from "@/lib/cloudinary";
import { checkRateLimit } from "@/lib/rate-limit";
import { extractSafeVideoEmbedUrl } from "@/lib/security";
import {
  artistSchema,
  eventSchema,
  gateRedemptionSchema,
  manualBookingSchema,
  mediaItemSchema,
  refundBookingSchema,
  siteSettingsSchema,
  ticketTierSchema,
} from "@/lib/validations";

const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function generateBookingCode(): string {
  const bytes = crypto.randomBytes(8);
  let part1 = "";
  let part2 = "";
  for (let i = 0; i < 4; i++) {
    part1 += CODE_ALPHABET[bytes[i]! % CODE_ALPHABET.length];
    part2 += CODE_ALPHABET[bytes[i + 4]! % CODE_ALPHABET.length];
  }
  return `AM-${part1}-${part2}`;
}

export interface ActionState {
  ok: boolean;
  message: string;
}

function enforceAdminRateLimit(adminId: string) {
  const rate = checkRateLimit(`admin-mutation:${adminId}`, {
    limit: 60,
    windowMs: 60_000,
  });
  if (!rate.allowed) {
    throw new Error("Rate limit exceeded. Please slow down and try again.");
  }
}

function revalidateAll() {
  revalidatePath("/");
  revalidatePath("/admin", "layout");
}

function formatError(err: unknown): ActionState {
  if (err instanceof Error) {
    if (err.message.startsWith("UNAUTHORIZED")) {
      return { ok: false, message: "Unauthorized: Admin login required." };
    }
    return { ok: false, message: err.message };
  }
  return { ok: false, message: "An unexpected error occurred." };
}

// ============================================================================
// Site Settings
// ============================================================================

export async function saveSiteSettingsAction(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  try {
    const admin = await requireAdminAction();
    enforceAdminRateLimit(admin.id);

    const parsed = siteSettingsSchema.safeParse({
      concertTitle: formData.get("concertTitle"),
      tagline: formData.get("tagline"),
      heroDescription: formData.get("heroDescription"),
      heroImageUrl: formData.get("heroImageUrl") || undefined,
      heroVideoUrl: formData.get("heroVideoUrl") || undefined,
      contactEmail: formData.get("contactEmail") || undefined,
      contactPhone: formData.get("contactPhone") || undefined,
      whatsappNumber: formData.get("whatsappNumber") || undefined,
      instagramUrl: formData.get("instagramUrl") || undefined,
      facebookUrl: formData.get("facebookUrl") || undefined,
      youtubeUrl: formData.get("youtubeUrl") || undefined,
      tiktokUrl: formData.get("tiktokUrl") || undefined,
    });

    if (!parsed.success) {
      return {
        ok: false,
        message: parsed.error.issues[0]?.message ?? "Invalid settings input.",
      };
    }

    const db = getDb();
    await db
      .insert(siteSettings)
      .values({
        id: "default",
        ...parsed.data,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: siteSettings.id,
        set: {
          ...parsed.data,
          updatedAt: new Date(),
        },
      });

    await logAdminAction({
      admin,
      action: "site_settings.update",
      entityType: "site_settings",
      entityId: "default",
      details: { concertTitle: parsed.data.concertTitle },
    });

    revalidateAll();
    return { ok: true, message: "Site settings updated successfully." };
  } catch (err) {
    return formatError(err);
  }
}

// ============================================================================
// Events CRUD
// ============================================================================

export async function createEventAction(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  try {
    const admin = await requireAdminAction();
    enforceAdminRateLimit(admin.id);

    const parsed = eventSchema.safeParse({
      title: formData.get("title"),
      slug: formData.get("slug"),
      subtitle: formData.get("subtitle") || undefined,
      description: formData.get("description"),
      eventDate: formData.get("eventDate"),
      gatesOpenTime: formData.get("gatesOpenTime") || undefined,
      venueName: formData.get("venueName"),
      venueAddress: formData.get("venueAddress") || undefined,
      venueMapUrl: formData.get("venueMapUrl") || undefined,
      posterImageUrl: formData.get("posterImageUrl") || undefined,
      teaserVideoEmbedUrl: formData.get("teaserVideoEmbedUrl") || undefined,
      status: formData.get("status") || "draft",
      isFeatured: formData.get("isFeatured") === "on",
    });

    if (!parsed.success) {
      return {
        ok: false,
        message: parsed.error.issues[0]?.message ?? "Invalid event fields.",
      };
    }

    const db = getDb();
    const { id: _ignored, ...payload } = parsed.data;
    const [created] = await db.insert(events).values(payload).returning();

    await logAdminAction({
      admin,
      action: "event.create",
      entityType: "event",
      entityId: created?.id,
      details: { title: payload.title, status: payload.status },
    });

    revalidateAll();
    return { ok: true, message: `Event "${payload.title}" created.` };
  } catch (err) {
    return formatError(err);
  }
}

export async function updateEventStatusAction(
  eventId: string,
  status: "draft" | "published" | "sold_out" | "completed"
): Promise<ActionState> {
  try {
    const admin = await requireAdminAction();
    enforceAdminRateLimit(admin.id);

    await getDb()
      .update(events)
      .set({ status, updatedAt: new Date() })
      .where(eq(events.id, eventId));

    await logAdminAction({
      admin,
      action: "event.status_update",
      entityType: "event",
      entityId: eventId,
      details: { status },
    });

    revalidateAll();
    return { ok: true, message: "Event status updated." };
  } catch (err) {
    return formatError(err);
  }
}

export async function deleteEventAction(eventId: string): Promise<ActionState> {
  try {
    const admin = await requireAdminAction();
    enforceAdminRateLimit(admin.id);

    await getDb().delete(events).where(eq(events.id, eventId));

    await logAdminAction({
      admin,
      action: "event.delete",
      entityType: "event",
      entityId: eventId,
    });

    revalidateAll();
    return { ok: true, message: "Event deleted." };
  } catch (err) {
    return formatError(err);
  }
}

// ============================================================================
// Artists CRUD
// ============================================================================

export async function createArtistAction(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  try {
    const admin = await requireAdminAction();
    enforceAdminRateLimit(admin.id);

    const parsed = artistSchema.safeParse({
      eventId: formData.get("eventId") || undefined,
      name: formData.get("name"),
      role: formData.get("role"),
      bio: formData.get("bio") || undefined,
      imageUrl: formData.get("imageUrl") || undefined,
      instagramUrl: formData.get("instagramUrl") || undefined,
      youtubeUrl: formData.get("youtubeUrl") || undefined,
      isHeadliner: formData.get("isHeadliner") === "on",
      displayOrder: formData.get("displayOrder") || 0,
      isVisible: formData.get("isVisible") !== "off",
    });

    if (!parsed.success) {
      return {
        ok: false,
        message: parsed.error.issues[0]?.message ?? "Invalid artist fields.",
      };
    }

    const db = getDb();
    const { id: _ignored, ...payload } = parsed.data;
    const [created] = await db.insert(artists).values(payload).returning();

    await logAdminAction({
      admin,
      action: "artist.create",
      entityType: "artist",
      entityId: created?.id,
      details: { name: payload.name, isHeadliner: payload.isHeadliner },
    });

    revalidateAll();
    return { ok: true, message: `Artist "${payload.name}" added to lineup.` };
  } catch (err) {
    return formatError(err);
  }
}

export async function toggleArtistVisibilityAction(
  artistId: string,
  isVisible: boolean
): Promise<ActionState> {
  try {
    const admin = await requireAdminAction();
    enforceAdminRateLimit(admin.id);

    await getDb()
      .update(artists)
      .set({ isVisible, updatedAt: new Date() })
      .where(eq(artists.id, artistId));

    await logAdminAction({
      admin,
      action: "artist.visibility_toggle",
      entityType: "artist",
      entityId: artistId,
      details: { isVisible },
    });

    revalidateAll();
    return { ok: true, message: "Artist visibility updated." };
  } catch (err) {
    return formatError(err);
  }
}

export async function deleteArtistAction(
  artistId: string
): Promise<ActionState> {
  try {
    const admin = await requireAdminAction();
    enforceAdminRateLimit(admin.id);

    await getDb().delete(artists).where(eq(artists.id, artistId));

    await logAdminAction({
      admin,
      action: "artist.delete",
      entityType: "artist",
      entityId: artistId,
    });

    revalidateAll();
    return { ok: true, message: "Artist removed from lineup." };
  } catch (err) {
    return formatError(err);
  }
}

// ============================================================================
// Ticket Tiers CRUD
// ============================================================================

export async function createTicketTierAction(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  try {
    const admin = await requireAdminAction();
    enforceAdminRateLimit(admin.id);

    const parsed = ticketTierSchema.safeParse({
      eventId: formData.get("eventId") || undefined,
      name: formData.get("name"),
      category: formData.get("category") || "general",
      admitsCount: formData.get("admitsCount") || 1,
      description: formData.get("description") || undefined,
      perksText: formData.get("perksText") || "",
      priceLkr: formData.get("priceLkr"),
      atGatePriceLkr: formData.get("atGatePriceLkr") || "",
      onlineQuota: formData.get("onlineQuota") || 0,
      physicalOutletQuota: formData.get("physicalOutletQuota") || 0,
      atGateQuota: formData.get("atGateQuota") || 0,
      onlineBookRange: formData.get("onlineBookRange") || undefined,
      availableOnline: formData.get("availableOnline") === "on",
      availableAtGate: formData.get("availableAtGate") === "on",
      physicalOutletsInfo: formData.get("physicalOutletsInfo") || undefined,
      gateRedemptionNote: formData.get("gateRedemptionNote") || undefined,
      refundPolicy: formData.get("refundPolicy") || "event_cancel_only",
      refundPolicyNote: formData.get("refundPolicyNote") || undefined,
      status: formData.get("status") || "coming_soon",
      bookingNote: formData.get("bookingNote") || undefined,
      displayOrder: formData.get("displayOrder") || 0,
      isVisible: formData.get("isVisible") !== "off",
    });

    if (!parsed.success) {
      return {
        ok: false,
        message: parsed.error.issues[0]?.message ?? "Invalid ticket fields.",
      };
    }

    const perks = parsed.data.perksText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .slice(0, 12);

    const db = getDb();
    const [created] = await db
      .insert(ticketTiers)
      .values({
        eventId: parsed.data.eventId,
        name: parsed.data.name,
        category: parsed.data.category,
        admitsCount: parsed.data.admitsCount,
        description: parsed.data.description,
        perks,
        priceLkr: parsed.data.priceLkr,
        atGatePriceLkr: parsed.data.atGatePriceLkr,
        onlineQuota: parsed.data.onlineQuota,
        physicalOutletQuota: parsed.data.physicalOutletQuota,
        atGateQuota: parsed.data.atGateQuota,
        onlineBookRange: parsed.data.onlineBookRange,
        availableOnline: parsed.data.availableOnline,
        availableAtGate: parsed.data.availableAtGate,
        physicalOutletsInfo: parsed.data.physicalOutletsInfo,
        gateRedemptionNote: parsed.data.gateRedemptionNote,
        refundPolicy: parsed.data.refundPolicy,
        refundPolicyNote: parsed.data.refundPolicyNote,
        status: parsed.data.status,
        bookingNote: parsed.data.bookingNote,
        displayOrder: parsed.data.displayOrder,
        isVisible: parsed.data.isVisible,
      })
      .returning();

    await logAdminAction({
      admin,
      action: "ticket_tier.create",
      entityType: "ticket_tier",
      entityId: created?.id,
      details: {
        name: parsed.data.name,
        category: parsed.data.category,
        priceLkr: parsed.data.priceLkr,
        onlineQuota: parsed.data.onlineQuota,
      },
    });

    revalidateAll();
    return { ok: true, message: `Ticket tier "${parsed.data.name}" created.` };
  } catch (err) {
    return formatError(err);
  }
}

export async function updateTicketStatusAction(
  ticketId: string,
  status: "coming_soon" | "available" | "limited" | "sold_out"
): Promise<ActionState> {
  try {
    const admin = await requireAdminAction();
    enforceAdminRateLimit(admin.id);

    await getDb()
      .update(ticketTiers)
      .set({ status, updatedAt: new Date() })
      .where(eq(ticketTiers.id, ticketId));

    await logAdminAction({
      admin,
      action: "ticket_tier.status_update",
      entityType: "ticket_tier",
      entityId: ticketId,
      details: { status },
    });

    revalidateAll();
    return { ok: true, message: "Ticket status updated." };
  } catch (err) {
    return formatError(err);
  }
}

export async function deleteTicketTierAction(
  ticketId: string
): Promise<ActionState> {
  try {
    const admin = await requireAdminAction();
    enforceAdminRateLimit(admin.id);

    await getDb().delete(ticketTiers).where(eq(ticketTiers.id, ticketId));

    await logAdminAction({
      admin,
      action: "ticket_tier.delete",
      entityType: "ticket_tier",
      entityId: ticketId,
    });

    revalidateAll();
    return { ok: true, message: "Ticket tier deleted." };
  } catch (err) {
    return formatError(err);
  }
}

// ============================================================================
// Media Gallery CRUD (Cloudinary Images + YouTube/Vimeo Videos)
// ============================================================================

export async function createMediaItemAction(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  try {
    const admin = await requireAdminAction();
    enforceAdminRateLimit(admin.id);

    const parsed = mediaItemSchema.safeParse({
      eventId: formData.get("eventId") || undefined,
      title: formData.get("title"),
      caption: formData.get("caption") || undefined,
      type: formData.get("type"),
      url: formData.get("url"),
      thumbnailUrl: formData.get("thumbnailUrl") || undefined,
      cloudinaryPublicId: formData.get("cloudinaryPublicId") || undefined,
      displayOrder: formData.get("displayOrder") || 0,
      isVisible: formData.get("isVisible") !== "off",
    });

    if (!parsed.success) {
      return {
        ok: false,
        message: parsed.error.issues[0]?.message ?? "Invalid media input.",
      };
    }

    const finalUrl =
      parsed.data.type === "video"
        ? extractSafeVideoEmbedUrl(parsed.data.url)!
        : parsed.data.url;

    const db = getDb();
    const [created] = await db
      .insert(mediaItems)
      .values({
        eventId: parsed.data.eventId,
        title: parsed.data.title,
        caption: parsed.data.caption,
        type: parsed.data.type,
        url: finalUrl,
        thumbnailUrl: parsed.data.thumbnailUrl,
        cloudinaryPublicId: parsed.data.cloudinaryPublicId,
        displayOrder: parsed.data.displayOrder,
        isVisible: parsed.data.isVisible,
      })
      .returning();

    await logAdminAction({
      admin,
      action: "media.create",
      entityType: "media_item",
      entityId: created?.id,
      details: { title: parsed.data.title, type: parsed.data.type },
    });

    revalidateAll();
    return { ok: true, message: `Media item "${parsed.data.title}" added.` };
  } catch (err) {
    return formatError(err);
  }
}

export async function deleteMediaItemAction(
  mediaId: string
): Promise<ActionState> {
  try {
    const admin = await requireAdminAction();
    enforceAdminRateLimit(admin.id);

    const db = getDb();
    const [existing] = await db
      .select()
      .from(mediaItems)
      .where(eq(mediaItems.id, mediaId))
      .limit(1);

    await db.delete(mediaItems).where(eq(mediaItems.id, mediaId));

    if (existing?.cloudinaryPublicId) {
      await deleteCloudinaryAsset(existing.cloudinaryPublicId).catch((e) => {
        console.error("Failed to remove Cloudinary asset:", e);
      });
    }

    await logAdminAction({
      admin,
      action: "media.delete",
      entityType: "media_item",
      entityId: mediaId,
      details: { cloudinaryPublicId: existing?.cloudinaryPublicId ?? null },
    });

    revalidateAll();
    return { ok: true, message: "Media item deleted." };
  } catch (err) {
    return formatError(err);
  }
}

// ============================================================================
// Ticket Bookings, Gate Counter Handover & Refund Workflow
// ============================================================================

export async function createManualBookingAction(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  try {
    const admin = await requireAdminAction();
    enforceAdminRateLimit(admin.id);

    const parsed = manualBookingSchema.safeParse({
      ticketTierId: formData.get("ticketTierId"),
      quantity: formData.get("quantity") || 1,
      salesChannel: formData.get("salesChannel") || "online",
      buyerName: formData.get("buyerName"),
      buyerEmail: formData.get("buyerEmail") || undefined,
      buyerPhone: formData.get("buyerPhone"),
      buyerNic: formData.get("buyerNic") || undefined,
      paymentStatus: formData.get("paymentStatus") || "paid",
      paymentMethod: formData.get("paymentMethod") || "bank_transfer",
      paymentReference: formData.get("paymentReference") || undefined,
    });

    if (!parsed.success) {
      return {
        ok: false,
        message: parsed.error.issues[0]?.message ?? "Invalid booking details.",
      };
    }

    const db = getDb();
    const [tier] = await db
      .select()
      .from(ticketTiers)
      .where(eq(ticketTiers.id, parsed.data.ticketTierId))
      .limit(1);

    if (!tier) {
      return { ok: false, message: "Selected ticket tier does not exist." };
    }

    // Atomic quota enforcement for online bookings to prevent overselling the online ticket book
    if (parsed.data.salesChannel === "online" && tier.onlineQuota > 0) {
      const updatedTier = await db
        .update(ticketTiers)
        .set({
          onlineSold: sql`${ticketTiers.onlineSold} + ${parsed.data.quantity}`,
          updatedAt: new Date(),
        })
        .where(
          and(
            eq(ticketTiers.id, tier.id),
            sql`${ticketTiers.onlineSold} + ${parsed.data.quantity} <= ${ticketTiers.onlineQuota}`
          )
        )
        .returning({ id: ticketTiers.id });

      if (updatedTier.length === 0) {
        const remaining = Math.max(0, tier.onlineQuota - tier.onlineSold);
        return {
          ok: false,
          message: `Online quota exceeded for "${tier.name}". Only ${remaining} ticket(s) left in the online allocation.`,
        };
      }
    }

    const unitPriceLkr =
      parsed.data.salesChannel === "at_gate" && tier.atGatePriceLkr !== null
        ? tier.atGatePriceLkr
        : tier.priceLkr;
    const totalAmountLkr = unitPriceLkr * parsed.data.quantity;
    const bookingCode = generateBookingCode();

    const [created] = await db
      .insert(ticketBookings)
      .values({
        bookingCode,
        eventId: tier.eventId,
        ticketTierId: tier.id,
        quantity: parsed.data.quantity,
        unitPriceLkr,
        totalAmountLkr,
        salesChannel: parsed.data.salesChannel,
        buyerName: parsed.data.buyerName,
        buyerEmail: parsed.data.buyerEmail,
        buyerPhone: parsed.data.buyerPhone,
        buyerNic: parsed.data.buyerNic,
        paymentStatus: parsed.data.paymentStatus,
        paymentMethod: parsed.data.paymentMethod,
        paymentReference: parsed.data.paymentReference,
      })
      .returning();

    await logAdminAction({
      admin,
      action: "booking.create",
      entityType: "ticket_booking",
      entityId: created?.id,
      details: {
        bookingCode,
        tierName: tier.name,
        quantity: parsed.data.quantity,
        salesChannel: parsed.data.salesChannel,
        totalAmountLkr,
      },
    });

    revalidateAll();
    return {
      ok: true,
      message: `Booking created! Code: ${bookingCode} (${parsed.data.quantity}x ${tier.name})`,
    };
  } catch (err) {
    return formatError(err);
  }
}

export async function confirmBookingPaymentAction(
  bookingId: string
): Promise<ActionState> {
  try {
    const admin = await requireAdminAction();
    enforceAdminRateLimit(admin.id);

    const db = getDb();
    const updated = await db
      .update(ticketBookings)
      .set({ paymentStatus: "paid", updatedAt: new Date() })
      .where(
        and(
          eq(ticketBookings.id, bookingId),
          eq(ticketBookings.paymentStatus, "pending")
        )
      )
      .returning({ bookingCode: ticketBookings.bookingCode });

    if (updated.length === 0) {
      return {
        ok: false,
        message: "Booking is not in pending state or was not found.",
      };
    }

    await logAdminAction({
      admin,
      action: "booking.confirm_payment",
      entityType: "ticket_booking",
      entityId: bookingId,
      details: { bookingCode: updated[0]?.bookingCode },
    });

    revalidateAll();
    return { ok: true, message: "Payment confirmed." };
  } catch (err) {
    return formatError(err);
  }
}

export async function issuePhysicalTicketAtGateAction(
  bookingId: string,
  physicalTicketSerial: string
): Promise<ActionState> {
  try {
    const admin = await requireAdminAction();
    enforceAdminRateLimit(admin.id);

    const parsed = gateRedemptionSchema.safeParse({
      bookingId,
      physicalTicketSerial,
    });
    if (!parsed.success) {
      return {
        ok: false,
        message:
          parsed.error.issues[0]?.message ?? "Invalid ticket serial number.",
      };
    }

    const db = getDb();
    // Atomic anti-fraud guard: ONLY paid + not_redeemed bookings can receive a physical ticket at gate!
    const updated = await db
      .update(ticketBookings)
      .set({
        redemptionStatus: "physical_issued",
        physicalTicketSerial: parsed.data.physicalTicketSerial,
        redeemedAt: new Date(),
        redeemedByAdminId: admin.id,
        updatedAt: new Date(),
      })
      .where(
        and(
          eq(ticketBookings.id, parsed.data.bookingId),
          eq(ticketBookings.paymentStatus, "paid"),
          eq(ticketBookings.redemptionStatus, "not_redeemed")
        )
      )
      .returning({ bookingCode: ticketBookings.bookingCode });

    if (updated.length === 0) {
      return {
        ok: false,
        message:
          "Blocked: Booking must be PAID and NOT ALREADY REDEEMED/VOIDED before issuing a physical ticket.",
      };
    }

    await logAdminAction({
      admin,
      action: "booking.gate_physical_issued",
      entityType: "ticket_booking",
      entityId: parsed.data.bookingId,
      details: {
        bookingCode: updated[0]?.bookingCode,
        physicalTicketSerial: parsed.data.physicalTicketSerial,
      },
    });

    revalidateAll();
    return {
      ok: true,
      message: `Physical ticket (${parsed.data.physicalTicketSerial}) issued for ${updated[0]?.bookingCode}.`,
    };
  } catch (err) {
    return formatError(err);
  }
}

export async function processBookingRefundAction(
  bookingId: string,
  refundAmountLkr: number,
  refundReason: string
): Promise<ActionState> {
  try {
    const admin = await requireAdminAction();
    enforceAdminRateLimit(admin.id);

    const parsed = refundBookingSchema.safeParse({
      bookingId,
      refundAmountLkr,
      refundReason,
    });
    if (!parsed.success) {
      return {
        ok: false,
        message: parsed.error.issues[0]?.message ?? "Invalid refund details.",
      };
    }

    const db = getDb();
    const [existing] = await db
      .select()
      .from(ticketBookings)
      .where(eq(ticketBookings.id, parsed.data.bookingId))
      .limit(1);

    if (!existing) {
      return { ok: false, message: "Booking not found." };
    }

    if (existing.redemptionStatus !== "not_redeemed") {
      return {
        ok: false,
        message:
          "Cannot refund: Physical ticket was already issued/checked-in or booking is already voided.",
      };
    }

    if (
      existing.paymentStatus !== "paid" &&
      existing.paymentStatus !== "refund_requested"
    ) {
      return {
        ok: false,
        message: "Only paid or refund-requested bookings can be refunded.",
      };
    }

    if (parsed.data.refundAmountLkr > existing.totalAmountLkr) {
      return {
        ok: false,
        message: `Refund amount cannot exceed paid total (${existing.totalAmountLkr} LKR).`,
      };
    }

    const now = new Date();
    const updated = await db
      .update(ticketBookings)
      .set({
        paymentStatus: "refunded",
        redemptionStatus: "voided",
        refundAmountLkr: parsed.data.refundAmountLkr,
        refundReason: parsed.data.refundReason,
        refundRequestedAt: existing.refundRequestedAt ?? now,
        refundProcessedAt: now,
        refundProcessedByAdminId: admin.id,
        updatedAt: now,
      })
      .where(
        and(
          eq(ticketBookings.id, existing.id),
          eq(ticketBookings.redemptionStatus, "not_redeemed")
        )
      )
      .returning({ id: ticketBookings.id });

    if (updated.length === 0) {
      return {
        ok: false,
        message: "Refund aborted: booking state changed concurrently.",
      };
    }

    // Release online quota back to stock so another fan can purchase it
    if (existing.salesChannel === "online") {
      await db
        .update(ticketTiers)
        .set({
          onlineSold: sql`GREATEST(${ticketTiers.onlineSold} - ${existing.quantity}, 0)`,
          updatedAt: now,
        })
        .where(eq(ticketTiers.id, existing.ticketTierId));
    }

    await logAdminAction({
      admin,
      action: "booking.refund_processed",
      entityType: "ticket_booking",
      entityId: existing.id,
      details: {
        bookingCode: existing.bookingCode,
        refundAmountLkr: parsed.data.refundAmountLkr,
        refundReason: parsed.data.refundReason,
        releasedOnlineQty:
          existing.salesChannel === "online" ? existing.quantity : 0,
      },
    });

    revalidateAll();
    return {
      ok: true,
      message: `Refund processed for ${existing.bookingCode}. Booking code voided & online quota restored.`,
    };
  } catch (err) {
    return formatError(err);
  }
}
