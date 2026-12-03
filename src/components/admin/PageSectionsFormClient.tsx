"use client";

import { useActionState, useState } from "react";
import {
  AlertCircle,
  CalendarClock,
  CheckCircle2,
  MapPin,
  Minus,
  Phone,
  Plus,
  Save,
  Sparkles,
  Ticket,
} from "lucide-react";
import { saveConcertConfigAction, type ActionState } from "@/app/actions/admin";
import type { ConcertConfigRecord, ContactPerson } from "@/db/schema";
import { CloudinaryUploadField } from "./CloudinaryUploadField";

const initialState: ActionState = { ok: false, message: "" };

const INPUT_CLS =
  "w-full rounded-xl border border-[#d9c8d0] bg-white px-3.5 py-2.5 text-sm text-[#261019] placeholder:text-[#9c7f8c] focus:border-[#8b1840] focus:ring-2 focus:ring-[#8b1840]/15 focus:outline-none";

const LABEL_CLS = "mb-1.5 block text-sm font-semibold text-[#351120]";

function toDateTimeLocalValue(dateInput: Date | string): string {
  const d = new Date(dateInput);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

const SECTION_JUMPS = [
  { id: "sec-hero", label: "1. Hero" },
  { id: "sec-countdown", label: "2. Countdown & Date" },
  { id: "sec-tickets-link", label: "3. Tickets Ministry" },
  { id: "sec-location", label: "4. Location & Video" },
  { id: "sec-contact", label: "5. Contact & Socials" },
];

export function PageSectionsFormClient({
  config,
}: {
  config: ConcertConfigRecord;
}) {
  const [state, formAction, isPending] = useActionState(
    saveConcertConfigAction,
    initialState
  );

  const [contacts, setContacts] = useState<ContactPerson[]>(() => {
    if (Array.isArray(config.contactNumbers) && config.contactNumbers.length > 0) {
      return config.contactNumbers;
    }
    if (config.contactPhone) {
      return [{ name: "", phone: config.contactPhone }];
    }
    return [];
  });

  function addContactRow() {
    if (contacts.length >= 10) return;
    setContacts((prev) => [...prev, { name: "", phone: "" }]);
  }

  function updateContactRow(
    index: number,
    field: "name" | "phone",
    value: string
  ) {
    setContacts((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    );
  }

  function removeContactRow(index: number) {
    setContacts((prev) => prev.filter((_, i) => i !== index));
  }

  return (
    <form action={formAction} className="space-y-6 pb-8">
      {/* Quick Section Jump Bar */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#e6d7de] bg-white p-3 shadow-xs">
        <span className="px-2 text-xs font-semibold text-[#7c5566]">
          Jump to:
        </span>
        {SECTION_JUMPS.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="rounded-xl border border-[#e6d7de] bg-[#fcf7f9] px-3 py-1.5 text-xs font-semibold text-[#5e0d29] transition hover:border-[#be185d]/40 hover:bg-[#fae9f0]"
          >
            {s.label}
          </a>
        ))}
      </div>

      {/* 1. HERO SECTION */}
      <section
        id="sec-hero"
        className="scroll-mt-24 space-y-5 rounded-2xl border border-[#e5d8de] bg-white p-5 shadow-xs sm:p-6"
      >
        <div className="flex items-center gap-2.5 border-b border-[#f0e5ea] pb-3.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#fdf0f5] text-[#8b1840]">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <h2 className="text-base font-bold text-[#350d1c]">
              1. Hero Section
            </h2>
            <p className="text-xs text-[#7c5566]">
              The first banner visitors see at the top of the Home Page.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={LABEL_CLS}>Top Badge Text *</label>
            <input
              name="badgeText"
              required
              defaultValue={config.badgeText}
              placeholder="Colombo Grand Musical Evening"
              className={INPUT_CLS}
            />
          </div>

          <div>
            <label className={LABEL_CLS}>Concert Title *</label>
            <input
              name="concertTitle"
              required
              defaultValue={config.concertTitle}
              placeholder="Adareta Mathakayak"
              className={INPUT_CLS}
            />
            <p className="mt-1 text-xs text-[#7c5566]">
              Keep &ldquo;Adareta Mathakayak&rdquo; to display the golden Sinhala
              title automatically.
            </p>
          </div>
        </div>

        <div>
          <label className={LABEL_CLS}>Tagline *</label>
          <input
            name="tagline"
            required
            defaultValue={config.tagline}
            className={INPUT_CLS}
          />
        </div>

        <div>
          <label className={LABEL_CLS}>Hero Description *</label>
          <textarea
            name="heroDescription"
            required
            rows={3}
            defaultValue={config.heroDescription}
            className={INPUT_CLS}
          />
        </div>

        <CloudinaryUploadField
          name="heroImageUrl"
          subfolder="hero"
          label="Hero Banner Image (Optional)"
          defaultValue={config.heroImageUrl ?? ""}
        />
      </section>

      {/* 2. COUNTDOWN + DATE & TIME */}
      <section
        id="sec-countdown"
        className="scroll-mt-24 space-y-5 rounded-2xl border border-[#e5d8de] bg-white p-5 shadow-xs sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f0e5ea] pb-3.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#fdf0f5] text-[#8b1840]">
              <CalendarClock className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-base font-bold text-[#350d1c]">
                2. Countdown &amp; Date / Time
              </h2>
              <p className="text-xs text-[#7c5566]">
                Controls the velvet countdown banner and concert schedule.
              </p>
            </div>
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#e5d8de] bg-[#fcf7f9] px-3.5 py-2 text-xs font-semibold text-[#47081e]">
            <input
              type="checkbox"
              name="showCountdown"
              defaultChecked={config.showCountdown}
              className="h-4 w-4 accent-[#7c1438]"
            />
            Show Live Countdown
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className={LABEL_CLS}>Concert Date &amp; Time *</label>
            <input
              type="datetime-local"
              name="eventDateTime"
              required
              defaultValue={toDateTimeLocalValue(config.eventDateTime)}
              className={INPUT_CLS}
            />
          </div>

          <div>
            <label className={LABEL_CLS}>Gates Open Time</label>
            <input
              name="gatesOpenTime"
              defaultValue={config.gatesOpenTime ?? ""}
              placeholder="5:30 PM"
              className={INPUT_CLS}
            />
          </div>

          <div>
            <label className={LABEL_CLS}>Status Badge</label>
            <input
              name="eventStatusLabel"
              defaultValue={config.eventStatusLabel ?? ""}
              placeholder="Tickets On Sale Now"
              className={INPUT_CLS}
            />
          </div>
        </div>
      </section>

      {/* 3. TICKETS MINISTRY LINK */}
      <section
        id="sec-tickets-link"
        className="scroll-mt-24 space-y-5 rounded-2xl border border-[#e5d8de] bg-white p-5 shadow-xs sm:p-6"
      >
        <div className="flex items-center gap-2.5 border-b border-[#f0e5ea] pb-3.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#fdf0f5] text-[#8b1840]">
            <Ticket className="h-4 w-4" />
          </span>
          <div>
            <h2 className="text-base font-bold text-[#350d1c]">
              3. Tickets Ministry Main Link
            </h2>
            <p className="text-xs text-[#7c5566]">
              Every &ldquo;Buy Tickets&rdquo; button on the site links directly
              to this URL.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={LABEL_CLS}>
              Tickets Ministry Event URL (HTTPS)
            </label>
            <input
              type="url"
              name="ticketsMinistryUrl"
              defaultValue={config.ticketsMinistryUrl ?? ""}
              placeholder="https://ticketsministry.com/concerts/adareta-mathakayak"
              className={INPUT_CLS}
            />
          </div>

          <div>
            <label className={LABEL_CLS}>Buy Button Label *</label>
            <input
              name="ticketsButtonLabel"
              required
              defaultValue={config.ticketsButtonLabel}
              placeholder="Buy Tickets on Tickets Ministry"
              className={INPUT_CLS}
            />
          </div>
        </div>

        <div>
          <label className={LABEL_CLS}>Tickets Section Note *</label>
          <input
            name="ticketsSectionNote"
            required
            defaultValue={config.ticketsSectionNote}
            className={INPUT_CLS}
          />
        </div>
      </section>

      {/* 4. LOCATION & TEASER VIDEO */}
      <section
        id="sec-location"
        className="scroll-mt-24 space-y-5 rounded-2xl border border-[#e5d8de] bg-white p-5 shadow-xs sm:p-6"
      >
        <div className="flex items-center gap-2.5 border-b border-[#f0e5ea] pb-3.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#fdf0f5] text-[#8b1840]">
            <MapPin className="h-4 w-4" />
          </span>
          <div>
            <h2 className="text-base font-bold text-[#350d1c]">
              4. Location &amp; Teaser Video
            </h2>
            <p className="text-xs text-[#7c5566]">
              Venue details, Google Maps link, and optional YouTube/Vimeo promo
              video.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={LABEL_CLS}>Venue Name *</label>
            <input
              name="venueName"
              required
              defaultValue={config.venueName}
              placeholder="Nelum Pokuna Outdoor Arena"
              className={INPUT_CLS}
            />
          </div>

          <div>
            <label className={LABEL_CLS}>Venue Address</label>
            <input
              name="venueAddress"
              defaultValue={config.venueAddress ?? ""}
              placeholder="Colombo 07, Sri Lanka"
              className={INPUT_CLS}
            />
          </div>

          <div>
            <label className={LABEL_CLS}>Google Maps Link (HTTPS)</label>
            <input
              type="url"
              name="venueMapUrl"
              defaultValue={config.venueMapUrl ?? ""}
              placeholder="https://maps.google.com/..."
              className={INPUT_CLS}
            />
          </div>

          <div>
            <label className={LABEL_CLS}>
              Teaser Video Link (YouTube / Vimeo)
            </label>
            <input
              type="url"
              name="teaserVideoEmbedUrl"
              defaultValue={config.teaserVideoEmbedUrl ?? ""}
              placeholder="https://www.youtube.com/watch?v=..."
              className={INPUT_CLS}
            />
          </div>
        </div>

        <div>
          <label className={LABEL_CLS}>Parking / Venue Notes</label>
          <input
            name="venueNotes"
            defaultValue={config.venueNotes ?? ""}
            className={INPUT_CLS}
          />
        </div>
      </section>

      {/* 5. CONTACT, SOCIALS & VISIBILITY */}
      <section
        id="sec-contact"
        className="scroll-mt-24 space-y-5 rounded-2xl border border-[#e5d8de] bg-white p-5 shadow-xs sm:p-6"
      >
        <div className="flex items-center gap-2.5 border-b border-[#f0e5ea] pb-3.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#fdf0f5] text-[#8b1840]">
            <Phone className="h-4 w-4" />
          </span>
          <div>
            <h2 className="text-base font-bold text-[#350d1c]">
              5. Contact, Socials &amp; Section Visibility
            </h2>
            <p className="text-xs text-[#7c5566]">
              Footer contact information and section ON/OFF toggles.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={LABEL_CLS}>Contact Email</label>
            <input
              type="email"
              name="contactEmail"
              defaultValue={config.contactEmail ?? ""}
              className={INPUT_CLS}
            />
          </div>

          <div>
            <label className={LABEL_CLS}>WhatsApp Number</label>
            <input
              name="whatsappNumber"
              defaultValue={config.whatsappNumber ?? ""}
              placeholder="+94771234567"
              className={INPUT_CLS}
            />
          </div>
        </div>

        {/* Multiple Named Contact Numbers */}
        <div className="space-y-3 rounded-2xl border border-[#e7dae0] bg-[#fcf8fa] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-sm font-semibold text-[#351120]">
                Contact Numbers (Name &amp; Phone)
              </p>
              <p className="text-xs text-[#7c5566]">
                Add one or more organizer phone numbers with names. Click{" "}
                <strong>-</strong> to remove a number.
              </p>
            </div>

            <button
              type="button"
              onClick={addContactRow}
              disabled={contacts.length >= 10}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#8b1840]/25 bg-white px-3.5 py-2 text-xs font-semibold text-[#7c1438] shadow-xs transition hover:bg-[#fdf0f5] disabled:opacity-50"
            >
              <Plus className="h-3.5 w-3.5 shrink-0" />
              Add Contact
            </button>
          </div>

          <input
            type="hidden"
            name="contactNumbersJson"
            value={JSON.stringify(contacts)}
          />

          {contacts.length === 0 ? (
            <p className="rounded-xl border border-dashed border-[#dcc9d2] bg-white px-4 py-3 text-xs text-[#8a6172]">
              No contact numbers added yet. Click &ldquo;+ Add Contact&rdquo; to
              add a name and phone number.
            </p>
          ) : (
            <div className="space-y-2.5">
              {contacts.map((contact, idx) => (
                <div
                  key={idx}
                  className="flex flex-col gap-2 rounded-xl border border-[#e7dae0] bg-white p-2.5 sm:flex-row sm:items-center"
                >
                  <button
                    type="button"
                    onClick={() => removeContactRow(idx)}
                    aria-label={`Remove contact ${contact.name || idx + 1}`}
                    title="Remove this contact"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center self-start rounded-xl border border-rose-200 bg-rose-50 text-rose-700 transition hover:bg-rose-100 sm:self-auto"
                  >
                    <Minus className="h-4 w-4" />
                  </button>

                  <input
                    type="text"
                    value={contact.name}
                    onChange={(e) =>
                      updateContactRow(idx, "name", e.target.value)
                    }
                    placeholder="Contact Name (e.g. Kasun — Tickets)"
                    className={INPUT_CLS}
                  />

                  <input
                    type="tel"
                    value={contact.phone}
                    onChange={(e) =>
                      updateContactRow(idx, "phone", e.target.value)
                    }
                    placeholder="Phone (e.g. +94 77 123 4567)"
                    className={INPUT_CLS}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={LABEL_CLS}>Instagram URL</label>
            <input
              type="url"
              name="instagramUrl"
              defaultValue={config.instagramUrl ?? ""}
              placeholder="https://instagram.com/..."
              className={INPUT_CLS}
            />
          </div>
          <div>
            <label className={LABEL_CLS}>Facebook URL</label>
            <input
              type="url"
              name="facebookUrl"
              defaultValue={config.facebookUrl ?? ""}
              placeholder="https://facebook.com/..."
              className={INPUT_CLS}
            />
          </div>
          <div>
            <label className={LABEL_CLS}>YouTube URL</label>
            <input
              type="url"
              name="youtubeUrl"
              defaultValue={config.youtubeUrl ?? ""}
              placeholder="https://youtube.com/..."
              className={INPUT_CLS}
            />
          </div>
          <div>
            <label className={LABEL_CLS}>TikTok URL</label>
            <input
              type="url"
              name="tiktokUrl"
              defaultValue={config.tiktokUrl ?? ""}
              placeholder="https://tiktok.com/..."
              className={INPUT_CLS}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#e5d8de] bg-[#fcf7f9] px-3.5 py-2 text-xs font-semibold text-[#47081e]">
            <input
              type="checkbox"
              name="showLineupSection"
              defaultChecked={config.showLineupSection}
              className="h-4 w-4 accent-[#7c1438]"
            />
            Show Artist Lineup Section
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#e5d8de] bg-[#fcf7f9] px-3.5 py-2 text-xs font-semibold text-[#47081e]">
            <input
              type="checkbox"
              name="showGallerySection"
              defaultChecked={config.showGallerySection}
              className="h-4 w-4 accent-[#7c1438]"
            />
            Show Gallery Section
          </label>
        </div>
      </section>

      {/* STICKY SAVE BAR */}
      <div className="sticky bottom-3 z-20 flex flex-col items-stretch justify-between gap-3 rounded-2xl border border-[#8b1840]/25 bg-white/95 p-4 shadow-xl shadow-[#520b23]/12 backdrop-blur-md sm:bottom-4 sm:flex-row sm:items-center sm:gap-4">
        <div className="min-w-0 text-sm">
          {state.message ? (
            <p
              className={`flex items-start gap-2 font-semibold break-words ${
                state.ok ? "text-emerald-700" : "text-rose-700"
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
            <p className="text-xs font-medium text-[#6f4858]">
              Click Save to publish your changes immediately to the live
              website.
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="velvet-button inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-center text-sm font-semibold whitespace-normal text-white transition active:scale-95 disabled:opacity-60 sm:w-auto"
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
