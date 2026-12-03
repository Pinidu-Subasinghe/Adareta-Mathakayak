"use client";

import { useActionState, useTransition } from "react";
import { Plus, Trash2, CheckCircle2, AlertCircle } from "lucide-react";
import {
  createEventAction,
  deleteEventAction,
  updateEventStatusAction,
  type ActionState,
} from "@/app/actions/admin";
import type { EventRecord } from "@/db/schema";
import { CloudinaryUploadField } from "./CloudinaryUploadField";

const initialState: ActionState = { ok: false, message: "" };

export function EventManagerClient({ events }: { events: EventRecord[] }) {
  const [state, formAction, isPending] = useActionState(
    createEventAction,
    initialState
  );
  const [mutating, startTransition] = useTransition();

  return (
    <div className="space-y-8">
      <form
        action={formAction}
        className="space-y-5 rounded-2xl border border-slate-800 bg-[#0e1119] p-6"
      >
        <h2 className="text-base font-semibold text-white">
          Create New Concert Event
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Event Title *
            </label>
            <input
              name="title"
              required
              placeholder="Adareta Mathakayak — Colombo 2026"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              URL Slug * (lowercase &amp; hyphens)
            </label>
            <input
              name="slug"
              required
              placeholder="adareta-mathakayak-2026"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Subtitle
            </label>
            <input
              name="subtitle"
              placeholder="Grand Musical Evening"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Event Date &amp; Time *
            </label>
            <input
              type="datetime-local"
              name="eventDate"
              required
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Gates Open Time
            </label>
            <input
              name="gatesOpenTime"
              placeholder="5:30 PM"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Venue Name *
            </label>
            <input
              name="venueName"
              required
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
              placeholder="Colombo 07, Sri Lanka"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Google Maps URL (HTTPS)
            </label>
            <input
              type="url"
              name="venueMapUrl"
              placeholder="https://maps.google.com/..."
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            Description *
          </label>
          <textarea
            name="description"
            required
            rows={3}
            placeholder="Describe the concert experience, highlights, and program..."
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
          />
        </div>

        <CloudinaryUploadField
          name="posterImageUrl"
          subfolder="posters"
          label="Event Poster Image (Cloudinary)"
        />

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            Teaser Video URL (YouTube or Vimeo HTTPS link)
          </label>
          <input
            type="url"
            name="teaserVideoEmbedUrl"
            placeholder="https://www.youtube.com/watch?v=..."
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Status
            </label>
            <select
              name="status"
              defaultValue="published"
              className="rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            >
              <option value="draft">Draft (Hidden)</option>
              <option value="published">Published (Live)</option>
              <option value="sold_out">Sold Out</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <label className="mt-5 flex items-center gap-2 text-sm text-slate-300">
            <input
              type="checkbox"
              name="isFeatured"
              defaultChecked
              className="h-4 w-4 accent-[#d9a756]"
            />
            Feature as Main Event on Homepage
          </label>
        </div>

        {state.message && (
          <p
            className={`flex items-center gap-2 text-xs ${
              state.ok ? "text-emerald-400" : "text-rose-400"
            }`}
          >
            {state.ok ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : (
              <AlertCircle className="h-4 w-4" />
            )}
            {state.message}
          </p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center gap-2 rounded-xl bg-[#d9a756] px-5 py-2.5 text-xs font-semibold text-[#08070b] transition hover:brightness-110 disabled:opacity-60"
        >
          <Plus className="h-4 w-4" />
          {isPending ? "Saving..." : "Create Event"}
        </button>
      </form>

      {/* Events List */}
      <div className="space-y-3">
        <h2 className="text-base font-semibold text-white">
          Existing Events ({events.length})
        </h2>
        {events.length === 0 ? (
          <p className="rounded-2xl border border-slate-800 bg-[#0e1119] p-6 text-sm text-slate-400">
            No events created yet. Use the form above to publish your first
            concert event.
          </p>
        ) : (
          events.map((ev) => (
            <div
              key={ev.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800 bg-[#0e1119] p-5 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-white">{ev.title}</h3>
                  {ev.isFeatured && (
                    <span className="rounded-full bg-[#d9a756]/20 px-2.5 py-0.5 text-[10px] font-semibold text-[#f0cf90] uppercase">
                      Featured
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  {ev.venueName} ·{" "}
                  {new Intl.DateTimeFormat("en-LK", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  }).format(new Date(ev.eventDate))}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <select
                  aria-label="Event status"
                  defaultValue={ev.status}
                  disabled={mutating}
                  onChange={(e) => {
                    const nextStatus = e.target.value as
                      | "draft"
                      | "published"
                      | "sold_out"
                      | "completed";
                    startTransition(async () => {
                      await updateEventStatusAction(ev.id, nextStatus);
                    });
                  }}
                  className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-white"
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="sold_out">Sold Out</option>
                  <option value="completed">Completed</option>
                </select>

                <button
                  type="button"
                  disabled={mutating}
                  onClick={() => {
                    if (confirm(`Delete "${ev.title}"?`)) {
                      startTransition(async () => {
                        await deleteEventAction(ev.id);
                      });
                    }
                  }}
                  className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-2 text-rose-300 transition hover:bg-rose-500/20"
                  title="Delete event"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
