import { z } from "zod";
import {
  extractSafeVideoEmbedUrl,
  isSafeHttpsUrl,
  sanitizeText,
} from "@/lib/security";

const optionalHttpsUrl = z
  .string()
  .trim()
  .optional()
  .transform((v) => (v ? v : null))
  .refine((v) => v === null || isSafeHttpsUrl(v), {
    message: "Must be a valid HTTPS URL",
  });

const optionalVideoEmbedUrl = z
  .string()
  .trim()
  .optional()
  .transform((v) => {
    if (!v) return null;
    return extractSafeVideoEmbedUrl(v) ?? "__INVALID__";
  })
  .refine((v) => v !== "__INVALID__", {
    message: "Only valid HTTPS YouTube or Vimeo video URLs are allowed",
  });

export const siteSettingsSchema = z.object({
  concertTitle: z.string().transform(sanitizeText).pipe(z.string().min(2).max(120)),
  tagline: z.string().transform(sanitizeText).pipe(z.string().min(2).max(200)),
  heroDescription: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().min(10).max(1000)),
  heroImageUrl: optionalHttpsUrl,
  heroVideoUrl: optionalHttpsUrl,
  contactEmail: z
    .string()
    .trim()
    .optional()
    .transform((v) => (v ? v : null))
    .refine(
      (v) => v === null || z.string().email().safeParse(v).success,
      "Invalid email address"
    ),
  contactPhone: z
    .string()
    .trim()
    .max(30)
    .optional()
    .transform((v) => (v ? sanitizeText(v) : null)),
  whatsappNumber: z
    .string()
    .trim()
    .max(20)
    .optional()
    .transform((v) => (v ? v.replace(/[^\d+]/g, "") : null)),
  instagramUrl: optionalHttpsUrl,
  facebookUrl: optionalHttpsUrl,
  youtubeUrl: optionalHttpsUrl,
  tiktokUrl: optionalHttpsUrl,
});

export const eventSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().transform(sanitizeText).pipe(z.string().min(2).max(140)),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug may contain only lowercase letters, numbers, and hyphens"
    )
    .min(2)
    .max(100),
  subtitle: z
    .string()
    .optional()
    .transform((v) => (v ? sanitizeText(v) : null))
    .refine((v) => v === null || v.length <= 200, "Subtitle too long"),
  description: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().min(10).max(4000)),
  eventDate: z.coerce.date(),
  gatesOpenTime: z
    .string()
    .optional()
    .transform((v) => (v ? sanitizeText(v) : null))
    .refine((v) => v === null || v.length <= 40, "Gates open time too long"),
  venueName: z.string().transform(sanitizeText).pipe(z.string().min(2).max(160)),
  venueAddress: z
    .string()
    .optional()
    .transform((v) => (v ? sanitizeText(v) : null))
    .refine((v) => v === null || v.length <= 300, "Venue address too long"),
  venueMapUrl: optionalHttpsUrl,
  posterImageUrl: optionalHttpsUrl,
  teaserVideoEmbedUrl: optionalVideoEmbedUrl,
  status: z.enum(["draft", "published", "sold_out", "completed"]),
  isFeatured: z.boolean().default(false),
});

export const artistSchema = z.object({
  id: z.string().uuid().optional(),
  eventId: z
    .string()
    .optional()
    .transform((v) => (v ? v : null))
    .refine((v) => v === null || z.string().uuid().safeParse(v).success, {
      message: "Invalid event ID",
    }),
  name: z.string().transform(sanitizeText).pipe(z.string().min(2).max(120)),
  role: z.string().transform(sanitizeText).pipe(z.string().min(2).max(100)),
  bio: z
    .string()
    .optional()
    .transform((v) => (v ? sanitizeText(v) : null))
    .refine((v) => v === null || v.length <= 1500, "Bio too long"),
  imageUrl: optionalHttpsUrl,
  instagramUrl: optionalHttpsUrl,
  youtubeUrl: optionalHttpsUrl,
  isHeadliner: z.boolean().default(false),
  displayOrder: z.coerce.number().int().min(0).max(999).default(0),
  isVisible: z.boolean().default(true),
});

export const ticketTierSchema = z.object({
  id: z.string().uuid().optional(),
  eventId: z
    .string()
    .optional()
    .transform((v) => (v ? v : null))
    .refine((v) => v === null || z.string().uuid().safeParse(v).success, {
      message: "Invalid event ID",
    }),
  name: z.string().transform(sanitizeText).pipe(z.string().min(2).max(100)),
  category: z
    .enum(["general", "couple", "vip", "vvip", "group"])
    .default("general"),
  admitsCount: z.coerce.number().int().min(1).max(20).default(1),
  description: z
    .string()
    .optional()
    .transform((v) => (v ? sanitizeText(v) : null))
    .refine((v) => v === null || v.length <= 600, "Description too long"),
  perksText: z.string().optional().default(""),
  priceLkr: z.coerce.number().int().min(0).max(10_000_000),
  atGatePriceLkr: z
    .union([z.coerce.number().int().min(0).max(10_000_000), z.literal("")])
    .optional()
    .transform((v) => (v === "" || v === undefined ? null : v)),
  onlineQuota: z.coerce.number().int().min(0).max(1_000_000).default(0),
  physicalOutletQuota: z.coerce.number().int().min(0).max(1_000_000).default(0),
  atGateQuota: z.coerce.number().int().min(0).max(1_000_000).default(0),
  onlineBookRange: z
    .string()
    .optional()
    .transform((v) => (v ? sanitizeText(v) : null))
    .refine((v) => v === null || v.length <= 160, "Book range too long"),
  availableOnline: z.boolean().default(true),
  availableAtGate: z.boolean().default(true),
  physicalOutletsInfo: z
    .string()
    .optional()
    .transform((v) => (v ? sanitizeText(v) : null))
    .refine((v) => v === null || v.length <= 400, "Outlets info too long"),
  gateRedemptionNote: z
    .string()
    .optional()
    .transform((v) => (v ? sanitizeText(v) : null))
    .refine((v) => v === null || v.length <= 400, "Gate note too long"),
  refundPolicy: z
    .enum(["event_cancel_only", "partial_before_cutoff", "non_refundable"])
    .default("event_cancel_only"),
  refundPolicyNote: z
    .string()
    .optional()
    .transform((v) => (v ? sanitizeText(v) : null))
    .refine((v) => v === null || v.length <= 500, "Refund policy note too long"),
  status: z.enum(["coming_soon", "available", "limited", "sold_out"]),
  bookingNote: z
    .string()
    .optional()
    .transform((v) => (v ? sanitizeText(v) : null))
    .refine((v) => v === null || v.length <= 300, "Booking note too long"),
  displayOrder: z.coerce.number().int().min(0).max(999).default(0),
  isVisible: z.boolean().default(true),
});

export const manualBookingSchema = z.object({
  ticketTierId: z.string().uuid("Please select a ticket tier"),
  quantity: z.coerce.number().int().min(1).max(20),
  salesChannel: z
    .enum(["online", "physical_outlet", "at_gate"])
    .default("online"),
  buyerName: z.string().transform(sanitizeText).pipe(z.string().min(2).max(120)),
  buyerEmail: z
    .string()
    .trim()
    .optional()
    .transform((v) => (v ? v : null))
    .refine(
      (v) => v === null || z.string().email().safeParse(v).success,
      "Invalid buyer email"
    ),
  buyerPhone: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().min(7).max(25)),
  buyerNic: z
    .string()
    .optional()
    .transform((v) => (v ? sanitizeText(v).toUpperCase() : null))
    .refine((v) => v === null || v.length <= 20, "Invalid NIC / ID"),
  paymentStatus: z.enum(["pending", "paid"]).default("paid"),
  paymentMethod: z
    .enum(["bank_transfer", "payhere", "stripe", "cash_outlet", "cash_gate"])
    .default("bank_transfer"),
  paymentReference: z
    .string()
    .optional()
    .transform((v) => (v ? sanitizeText(v) : null))
    .refine((v) => v === null || v.length <= 120, "Reference too long"),
});

export const gateRedemptionSchema = z.object({
  bookingId: z.string().uuid(),
  physicalTicketSerial: z
    .string()
    .transform(sanitizeText)
    .pipe(
      z
        .string()
        .min(2, "Enter the physical ticket serial number from the ticket book")
        .max(80)
    ),
});

export const refundBookingSchema = z.object({
  bookingId: z.string().uuid(),
  refundAmountLkr: z.coerce.number().int().min(0).max(50_000_000),
  refundReason: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().min(5, "Please provide a clear refund reason").max(400)),
});

export const mediaItemSchema = z
  .object({
    id: z.string().uuid().optional(),
    eventId: z
      .string()
      .optional()
      .transform((v) => (v ? v : null))
      .refine((v) => v === null || z.string().uuid().safeParse(v).success, {
        message: "Invalid event ID",
      }),
    title: z.string().transform(sanitizeText).pipe(z.string().min(2).max(140)),
    caption: z
      .string()
      .optional()
      .transform((v) => (v ? sanitizeText(v) : null))
      .refine((v) => v === null || v.length <= 500, "Caption too long"),
    type: z.enum(["image", "video"]),
    url: z.string().trim().min(1, "Media URL is required"),
    thumbnailUrl: optionalHttpsUrl,
    cloudinaryPublicId: z
      .string()
      .trim()
      .max(250)
      .optional()
      .transform((v) => (v ? v : null)),
    displayOrder: z.coerce.number().int().min(0).max(999).default(0),
    isVisible: z.boolean().default(true),
  })
  .superRefine((data, ctx) => {
    if (data.type === "image") {
      if (!isSafeHttpsUrl(data.url)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["url"],
          message: "Image URL must be a valid HTTPS URL",
        });
      }
    } else if (data.type === "video") {
      const embedUrl = extractSafeVideoEmbedUrl(data.url);
      if (!embedUrl) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["url"],
          message: "Video URL must be a valid HTTPS YouTube or Vimeo link",
        });
      }
    }
  });
