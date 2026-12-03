"use client";

import { useActionState } from "react";
import {
  AlertCircle,
  CalendarClock,
  CheckCircle2,
  MapPin,
  Phone,
  Save,
  Sparkles,
  Ticket,
} from "lucide-react";
import { saveConcertConfigAction, type ActionState } from "@/app/actions/admin";
import type { ConcertConfigRecord } from "@/db/schema";
import { CloudinaryUploadField } from "./CloudinaryUploadField";

const initialState: ActionState = { ok: false, message: "" };

function toDateTimeLocalValue(dateInput: Date | string): string {
  const d = new Date(dateInput);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function PageSectionsFormClient({
  config,
}: {
  config: ConcertConfigRecord;
}) {
  const [state, formAction, isPending] = useActionState(
    saveConcertConfigAction,
    initialState
  );

  return (
    <form action={formAction} className="space-y-6">
      {/* 1. HERO SECTION */}
      <section className="space-y-4 rounded-2xl border border-slate-800 bg-[#0e1119] p-6">
        <div className="flex items-center gap-2 text-[#f0cf90]">
          <Sparkles className="h-4 w-4" />
          <h2 className="text-sm font-semibold tracking-wider uppercase">
            1. Hero Section
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Top Badge Text *
            </label>
            <input
              name="badgeText"
              required
              defaultValue={config.badgeText}
              placeholder="Colombo Grand Musical Evening"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Concert Title *
            </label>
            <input
              name="concertTitle"
              required
              defaultValue={config.concertTitle}
              placeholder="Adareta Mathakayak"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            Tagline *
          </label>
          <input
            name="tagline"
            required
            defaultValue={config.tagline}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            Hero Description *
          </label>
          <textarea
            name="heroDescription"
            required
            rows={2}
            defaultValue={config.heroDescription}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
          />
        </div>

        <CloudinaryUploadField
          name="heroImageUrl"
          subfolder="hero"
          label="Hero Banner Image (Cloudinary Upload or HTTPS URL)"
          defaultValue={config.heroImageUrl ?? ""}
        />
      </section>

      {/* 2. COUNTDOWN + DATE & TIME */}
      <section className="space-y-4 rounded-2xl border border-slate-800 bg-[#0e1119] p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[#f0cf90]">
            <CalendarClock className="h-4 w-4" />
            <h2 className="text-sm font-semibold tracking-wider uppercase">
              2. Countdown &amp; Date / Time
            </h2>
          </div>

          <label className="flex items-center gap-2 text-xs text-slate-300">
            <input
              type="checkbox"
              name="showCountdown"
              defaultChecked={config.showCountdown}
              className="h-4 w-4 accent-[#d9a756]"
            />
            Show Live Countdown Timer
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Concert Date &amp; Start Time *
            </label>
            <input
              type="datetime-local"
              name="eventDateTime"
              required
              defaultValue={toDateTimeLocalValue(config.eventDateTime)}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Gates Open Time
            </label>
            <input
              name="gatesOpenTime"
              defaultValue={config.gatesOpenTime ?? ""}
              placeholder="5:30 PM"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Status Heading (e.g. Tickets On Sale)
            </label>
            <input
              name="eventStatusLabel"
              defaultValue={config.eventStatusLabel ?? ""}
              placeholder="Tickets On Sale Now"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* 3. TICKETS MINISTRY LINK */}
      <section className="space-y-4 rounded-2xl border border-slate-800 bg-[#0e1119] p-6">
        <div className="flex items-center gap-2 text-[#f0cf90]">
          <Ticket className="h-4 w-4" />
          <h2 className="text-sm font-semibold tracking-wider uppercase">
            3. Tickets Ministry Main Link
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Tickets Ministry Main Event URL (HTTPS)
            </label>
            <input
              type="url"
              name="ticketsMinistryUrl"
              defaultValue={config.ticketsMinistryUrl ?? ""}
              placeholder="https://ticketsministry.com/concerts/adareta-mathakayak"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Buy Button Label *
            </label>
            <input
              name="ticketsButtonLabel"
              required
              defaultValue={config.ticketsButtonLabel}
              placeholder="Buy Tickets on Tickets Ministry"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            Tickets Section Note *
          </label>
          <input
            name="ticketsSectionNote"
            required
            defaultValue={config.ticketsSectionNote}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
          />
        </div>
      </section>

      {/* 4. LOCATION & TEASER VIDEO */}
      <section className="space-y-4 rounded-2xl border border-slate-800 bg-[#0e1119] p-6">
        <div className="flex items-center gap-2 text-[#f0cf90]">
          <MapPin className="h-4 w-4" />
          <h2 className="text-sm font-semibold tracking-wider uppercase">
            4. Location &amp; Teaser Video
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Venue Name *
            </label>
            <input
              name="venueName"
              required
              defaultValue={config.venueName}
              placeholder="Nelum Pokuna Outdoor Arena"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Venue Address
            </label>
            <input
              name="venueAddress"
              defaultValue={config.venueAddress ?? ""}
              placeholder="Colombo 07, Sri Lanka"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Google Maps Link (HTTPS)
            </label>
            <input
              type="url"
              name="venueMapUrl"
              defaultValue={config.venueMapUrl ?? ""}
              placeholder="https://maps.google.com/..."
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Teaser Video Link (YouTube or Vimeo HTTPS)
            </label>
            <input
              type="url"
              name="teaserVideoEmbedUrl"
              defaultValue={config.teaserVideoEmbedUrl ?? ""}
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            Parking / Venue Notes
          </label>
          <input
            name="venueNotes"
            defaultValue={config.venueNotes ?? ""}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
          />
        </div>
      </section>

      {/* 5. CONTACT, SOCIALS & SECTION TOGGLES */}
      <section className="space-y-4 rounded-2xl border border-slate-800 bg-[#0e1119] p-6">
        <div className="flex items-center gap-2 text-[#f0cf90]">
          <Phone className="h-4 w-4" />
          <h2 className="text-sm font-semibold tracking-wider uppercase">
            5. Contact, Socials &amp; Visibility
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Contact Email
            </label>
            <input
              type="email"
              name="contactEmail"
              defaultValue={config.contactEmail ?? ""}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Contact Phone
            </label>
            <input
              name="contactPhone"
              defaultValue={config.contactPhone ?? ""}
              placeholder="+94 77 123 4567"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              WhatsApp Number
            </label>
            <input
              name="whatsappNumber"
              defaultValue={config.whatsappNumber ?? ""}
              placeholder="+94771234567"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <input
            type="url"
            name="instagramUrl"
            defaultValue={config.instagramUrl ?? ""}
            placeholder="Instagram URL (https://...)"
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#d9a756] focus:outline-none"
          />
          <input
            type="url"
            name="facebookUrl"
            defaultValue={config.facebookUrl ?? ""}
            placeholder="Facebook URL (https://...)"
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#d9a756] focus:outline-none"
          />
          <input
            type="url"
            name="youtubeUrl"
            defaultValue={config.youtubeUrl ?? ""}
            placeholder="YouTube URL (https://...)"
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#d9a756] focus:outline-none"
          />
          <input
            type="url"
            name="tiktokUrl"
            defaultValue={config.tiktokUrl ?? ""}
            placeholder="TikTok URL (https://...)"
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#d9a756] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-6 pt-2 text-xs text-slate-300">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="showLineupSection"
              defaultChecked={config.showLineupSection}
              className="h-4 w-4 accent-[#d9a756]"
            />
            Show Artist Lineup Section
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="showGallerySection"
              defaultChecked={config.showGallerySection}
              className="h-4 w-4 accent-[#d9a756]"
            />
            Show Gallery Section
          </label>
        </div>
      </section>

      {/* SAVE BAR */}
      <div className="sticky bottom-3 flex flex-col items-stretch justify-between gap-3 rounded-2xl border border-[#d9a756]/35 bg-[#10131d]/95 p-4 shadow-2xl backdrop-blur-md sm:bottom-4 sm:flex-row sm:items-center sm:gap-4">
        <div className="min-w-0 text-xs">
          {state.message ? (
            <p
              className={`flex items-start gap-2 font-medium break-words ${
                state.ok ? "text-emerald-400" : "text-rose-400"
              }`}
            >
              {state.ok ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              )}
              <span>{state.message}</span>
            </p>
          ) : (
            <p className="text-slate-400">
              All edits go live immediately on the public Home Page.
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#d9a756] to-[#c48d3a] px-5 py-2.5 text-center text-xs leading-snug font-semibold whitespace-normal text-[#08070b] transition hover:brightness-110 disabled:opacity-60 sm:w-auto sm:px-6"
        >
          <Save className="h-4 w-4 shrink-0" />
          <span>
            {isPending ? "Publishing..." : "Save & Publish Home Page"}
          </span>
        </button>
      </div>
    </form>
  );
}
