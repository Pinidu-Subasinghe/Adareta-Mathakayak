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
    message: "Must be a valid HTTPS URL (starting with https://)",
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

const optionalText = (maxLen: number) =>
  z
    .string()
    .optional()
    .transform((v) => (v ? sanitizeText(v) : null))
    .refine((v) => v === null || v.length <= maxLen, {
      message: `Must be ${maxLen} characters or less`,
    });

const contactPersonSchema = z.object({
  name: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().min(1, "Contact name is required").max(80)),
  phone: z
    .string()
    .transform(sanitizeText)
    .pipe(
      z
        .string()
        .min(7, "Contact phone number is too short")
        .max(25, "Contact phone number is too long")
        .regex(/^[+\d\s\-()]+$/, "Invalid phone number format")
    ),
});

export const concertConfigSchema = z.object({
  // Hero
  badgeText: z.string().transform(sanitizeText).pipe(z.string().min(2).max(80)),
  concertTitle: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().min(2).max(120)),
  tagline: z.string().transform(sanitizeText).pipe(z.string().min(2).max(200)),
  heroDescription: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().min(10).max(1000)),
  heroImageUrl: optionalHttpsUrl,

  // Countdown + Date & Time
  showCountdown: z.boolean().default(true),
  eventDateTime: z.coerce.date(),
  gatesOpenTime: optionalText(40),
  eventStatusLabel: optionalText(60),

  // Tickets Ministry Link
  ticketsMinistryUrl: optionalHttpsUrl,
  ticketsButtonLabel: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().min(2).max(80)),
  ticketsSectionNote: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().min(2).max(300)),

  // Venue / Location
  venueName: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().min(2).max(160)),
  venueAddress: optionalText(250),
  venueNotes: optionalText(400),
  venueMapUrl: optionalHttpsUrl,
  teaserVideoEmbedUrl: optionalVideoEmbedUrl,

  // Contact & Socials
  contactEmail: z
    .string()
    .trim()
    .optional()
    .transform((v) => (v ? v : null))
    .refine(
      (v) => v === null || z.string().email().safeParse(v).success,
      "Invalid email address"
    ),
  contactPhone: optionalText(30),
  contactNumbers: z.array(contactPersonSchema).max(10).default([]),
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

  // Section Toggles
  showLineupSection: z.boolean().default(true),
  showGallerySection: z.boolean().default(true),
});

export const artistSchema = z.object({
  name: z.string().transform(sanitizeText).pipe(z.string().min(2).max(120)),
  role: z.string().transform(sanitizeText).pipe(z.string().min(2).max(100)),
  bio: optionalText(1000),
  imageUrl: optionalHttpsUrl,
  instagramUrl: optionalHttpsUrl,
  youtubeUrl: optionalHttpsUrl,
  isHeadliner: z.boolean().default(false),
  displayOrder: z.coerce.number().int().min(0).max(999).default(0),
  isVisible: z.boolean().default(true),
});

export const ticketPriceSchema = z.object({
  name: z.string().transform(sanitizeText).pipe(z.string().min(2).max(100)),
  subtitle: optionalText(140),
  priceLkr: z.coerce.number().int().min(0).max(10_000_000),
  perksText: z.string().optional().default(""),
  status: z.enum(["available", "limited", "sold_out", "coming_soon"]),
  customTicketUrl: optionalHttpsUrl,
  cardTheme: z
    .enum([
      "auto",
      "pearl_blossom",
      "blush_rose",
      "champagne_rose",
      "deep_velvet",
      "imperial_gold",
    ])
    .default("auto"),
  isHighlighted: z.boolean().default(false),
  displayOrder: z.coerce.number().int().min(0).max(999).default(0),
  isVisible: z.boolean().default(true),
});

export const mediaItemSchema = z
  .object({
    title: z.string().transform(sanitizeText).pipe(z.string().min(2).max(140)),
    caption: optionalText(400),
    type: z.enum(["image", "video"]),
    url: z.string().trim().min(1, "Media URL is required"),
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
      if (!extractSafeVideoEmbedUrl(data.url)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["url"],
          message: "Video URL must be a valid HTTPS YouTube or Vimeo link",
        });
      }
    }
  });
