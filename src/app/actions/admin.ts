"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { artists, concertConfig, mediaItems, ticketPrices } from "@/db/schema";
import { logAdminAction, requireAdminAction } from "@/lib/auth-guard";
import { deleteCloudinaryAsset } from "@/lib/cloudinary";
import { checkRateLimit } from "@/lib/rate-limit";
import { extractSafeVideoEmbedUrl } from "@/lib/security";
import {
  artistSchema,
  concertConfigSchema,
  mediaItemSchema,
  ticketPriceSchema,
} from "@/lib/validations";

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
// 1. Homepage Sections Editor (Hero, Countdown, Date/Time, Tickets Link, Location, Contact)
// ============================================================================

export async function saveConcertConfigAction(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  try {
    const admin = await requireAdminAction();
    enforceAdminRateLimit(admin.id);

    let rawContactNumbers: unknown = [];
    const contactNumbersRaw = formData.get("contactNumbersJson");
    if (typeof contactNumbersRaw === "string" && contactNumbersRaw.trim()) {
      try {
        const parsedJson = JSON.parse(contactNumbersRaw);
        if (Array.isArray(parsedJson)) {
          rawContactNumbers = parsedJson.filter(
            (item) =>
              item &&
              typeof item === "object" &&
              (String((item as { name?: unknown }).name ?? "").trim() !== "" ||
                String((item as { phone?: unknown }).phone ?? "").trim() !== "")
          );
        }
      } catch {
        return { ok: false, message: "Invalid contact numbers payload." };
      }
    }

    const parsed = concertConfigSchema.safeParse({
      badgeText: formData.get("badgeText"),
      concertTitle: formData.get("concertTitle"),
      tagline: formData.get("tagline"),
      heroDescription: formData.get("heroDescription"),
      heroImageUrl: formData.get("heroImageUrl") || undefined,

      showCountdown: formData.get("showCountdown") === "on",
      eventDateTime: formData.get("eventDateTime"),
      gatesOpenTime: formData.get("gatesOpenTime") || undefined,
      eventStatusLabel: formData.get("eventStatusLabel") || undefined,

      ticketsMinistryUrl: formData.get("ticketsMinistryUrl") || undefined,
      ticketsButtonLabel: formData.get("ticketsButtonLabel"),
      ticketsSectionNote: formData.get("ticketsSectionNote"),

      venueName: formData.get("venueName"),
      venueAddress: formData.get("venueAddress") || undefined,
      venueNotes: formData.get("venueNotes") || undefined,
      venueMapUrl: formData.get("venueMapUrl") || undefined,
      teaserVideoEmbedUrl: formData.get("teaserVideoEmbedUrl") || undefined,

      contactEmail: formData.get("contactEmail") || undefined,
      contactPhone:
        Array.isArray(rawContactNumbers) && rawContactNumbers[0]
          ? String(
              (rawContactNumbers[0] as { phone?: unknown }).phone ?? ""
            ) || undefined
          : undefined,
      contactNumbers: rawContactNumbers,
      whatsappNumber: formData.get("whatsappNumber") || undefined,
      instagramUrl: formData.get("instagramUrl") || undefined,
      facebookUrl: formData.get("facebookUrl") || undefined,
      youtubeUrl: formData.get("youtubeUrl") || undefined,
      tiktokUrl: formData.get("tiktokUrl") || undefined,

      showLineupSection: formData.get("showLineupSection") === "on",
      showGallerySection: formData.get("showGallerySection") === "on",
    });

    if (!parsed.success) {
      return {
        ok: false,
        message: parsed.error.issues[0]?.message ?? "Invalid page settings.",
      };
    }

    const db = getDb();
    await db
      .insert(concertConfig)
      .values({
        id: "default",
        ...parsed.data,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: concertConfig.id,
        set: {
          ...parsed.data,
          updatedAt: new Date(),
        },
      });

    await logAdminAction({
      admin,
      action: "homepage.update",
      entityType: "concert_config",
      entityId: "default",
      details: { concertTitle: parsed.data.concertTitle },
    });

    revalidateAll();
    return {
      ok: true,
      message: "Homepage updated! Changes are now live on the website.",
    };
  } catch (err) {
    return formatError(err);
  }
}

// ============================================================================
// 2. Artist Lineup
// ============================================================================

export async function createArtistAction(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  try {
    const admin = await requireAdminAction();
    enforceAdminRateLimit(admin.id);

    const parsed = artistSchema.safeParse({
      name: formData.get("name"),
      role: formData.get("role"),
      bio: formData.get("bio") || undefined,
      imageUrl: formData.get("imageUrl") || undefined,
      instagramUrl: formData.get("instagramUrl") || undefined,
      youtubeUrl: formData.get("youtubeUrl") || undefined,
      isHeadliner: formData.get("isHeadliner") === "on",
      displayOrder: formData.get("displayOrder") || 0,
      isVisible: true,
    });

    if (!parsed.success) {
      return {
        ok: false,
        message: parsed.error.issues[0]?.message ?? "Invalid artist details.",
      };
    }

    const [created] = await getDb()
      .insert(artists)
      .values(parsed.data)
      .returning();

    await logAdminAction({
      admin,
      action: "artist.create",
      entityType: "artist",
      entityId: created?.id,
      details: { name: parsed.data.name },
    });

    revalidateAll();
    return { ok: true, message: `"${parsed.data.name}" added to lineup.` };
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
    return { ok: true, message: "Visibility updated." };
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
    return { ok: true, message: "Artist removed." };
  } catch (err) {
    return formatError(err);
  }
}

// ============================================================================
// 3. Ticket Price Cards (Links directly to Tickets Ministry)
// ============================================================================

export async function createTicketPriceAction(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  try {
    const admin = await requireAdminAction();
    enforceAdminRateLimit(admin.id);

    const parsed = ticketPriceSchema.safeParse({
      name: formData.get("name"),
      subtitle: formData.get("subtitle") || undefined,
      priceLkr: formData.get("priceLkr"),
      perksText: formData.get("perksText") || "",
      status: formData.get("status") || "available",
      customTicketUrl: formData.get("customTicketUrl") || undefined,
      cardTheme: formData.get("cardTheme") || "auto",
      isHighlighted: formData.get("isHighlighted") === "on",
      displayOrder: formData.get("displayOrder") || 0,
      isVisible: true,
    });

    if (!parsed.success) {
      return {
        ok: false,
        message: parsed.error.issues[0]?.message ?? "Invalid ticket price.",
      };
    }

    const perks = parsed.data.perksText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .slice(0, 10);

    const [created] = await getDb()
      .insert(ticketPrices)
      .values({
        name: parsed.data.name,
        subtitle: parsed.data.subtitle,
        priceLkr: parsed.data.priceLkr,
        perks,
        status: parsed.data.status,
        customTicketUrl: parsed.data.customTicketUrl,
        cardTheme: parsed.data.cardTheme,
        isHighlighted: parsed.data.isHighlighted,
        displayOrder: parsed.data.displayOrder,
        isVisible: parsed.data.isVisible,
      })
      .returning();

    await logAdminAction({
      admin,
      action: "ticket_price.create",
      entityType: "ticket_price",
      entityId: created?.id,
      details: { name: parsed.data.name, priceLkr: parsed.data.priceLkr },
    });

    revalidateAll();
    return { ok: true, message: `Ticket card "${parsed.data.name}" added.` };
  } catch (err) {
    return formatError(err);
  }
}

export async function updateTicketPriceStatusAction(
  ticketId: string,
  status: "available" | "limited" | "sold_out" | "coming_soon"
): Promise<ActionState> {
  try {
    const admin = await requireAdminAction();
    enforceAdminRateLimit(admin.id);

    await getDb()
      .update(ticketPrices)
      .set({ status, updatedAt: new Date() })
      .where(eq(ticketPrices.id, ticketId));

    await logAdminAction({
      admin,
      action: "ticket_price.status_update",
      entityType: "ticket_price",
      entityId: ticketId,
      details: { status },
    });

    revalidateAll();
    return { ok: true, message: "Status updated." };
  } catch (err) {
    return formatError(err);
  }
}

export async function updateTicketPriceThemeAction(
  ticketId: string,
  cardTheme:
    | "auto"
    | "pearl_blossom"
    | "blush_rose"
    | "champagne_rose"
    | "deep_velvet"
    | "imperial_gold"
): Promise<ActionState> {
  try {
    const admin = await requireAdminAction();
    enforceAdminRateLimit(admin.id);

    await getDb()
      .update(ticketPrices)
      .set({ cardTheme, updatedAt: new Date() })
      .where(eq(ticketPrices.id, ticketId));

    await logAdminAction({
      admin,
      action: "ticket_price.theme_update",
      entityType: "ticket_price",
      entityId: ticketId,
      details: { cardTheme },
    });

    revalidateAll();
    return { ok: true, message: "Card color theme updated." };
  } catch (err) {
    return formatError(err);
  }
}

export async function deleteTicketPriceAction(
  ticketId: string
): Promise<ActionState> {
  try {
    const admin = await requireAdminAction();
    enforceAdminRateLimit(admin.id);

    await getDb().delete(ticketPrices).where(eq(ticketPrices.id, ticketId));

    await logAdminAction({
      admin,
      action: "ticket_price.delete",
      entityType: "ticket_price",
      entityId: ticketId,
    });

    revalidateAll();
    return { ok: true, message: "Ticket card deleted." };
  } catch (err) {
    return formatError(err);
  }
}

// ============================================================================
// 4. Media Gallery (Cloudinary Images + YouTube/Vimeo Videos)
// ============================================================================

export async function createMediaItemAction(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  try {
    const admin = await requireAdminAction();
    enforceAdminRateLimit(admin.id);

    const parsed = mediaItemSchema.safeParse({
      title: formData.get("title"),
      caption: formData.get("caption") || undefined,
      type: formData.get("type"),
      url: formData.get("url"),
      cloudinaryPublicId: formData.get("cloudinaryPublicId") || undefined,
      displayOrder: formData.get("displayOrder") || 0,
      isVisible: true,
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

    const [created] = await getDb()
      .insert(mediaItems)
      .values({
        title: parsed.data.title,
        caption: parsed.data.caption,
        type: parsed.data.type,
        url: finalUrl,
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
    return { ok: true, message: `"${parsed.data.title}" added to gallery.` };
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
    });

    revalidateAll();
    return { ok: true, message: "Media item deleted." };
  } catch (err) {
    return formatError(err);
  }
}
