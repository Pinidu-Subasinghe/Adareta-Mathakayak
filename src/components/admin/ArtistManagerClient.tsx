"use client";

import { useActionState, useTransition } from "react";
import {
  Plus,
  Trash2,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import {
  createArtistAction,
  deleteArtistAction,
  toggleArtistVisibilityAction,
  type ActionState,
} from "@/app/actions/admin";
import type { ArtistRecord, EventRecord } from "@/db/schema";
import { CloudinaryUploadField } from "./CloudinaryUploadField";

const initialState: ActionState = { ok: false, message: "" };

export function ArtistManagerClient({
  artists,
  events,
}: {
  artists: ArtistRecord[];
  events: EventRecord[];
}) {
  const [state, formAction, isPending] = useActionState(
    createArtistAction,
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
          Add Artist to Lineup
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Artist / Band Name *
            </label>
            <input
              name="name"
              required
              placeholder="Artist Name"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Role / Category *
            </label>
            <input
              name="role"
              required
              defaultValue="Featured Vocalist"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Linked Event (Optional)
            </label>
            <select
              name="eventId"
              defaultValue=""
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            >
              <option value="">All / General Concert</option>
              {events.map((ev) => (
                <option key={ev.id} value={ev.id}>
                  {ev.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Display Order
            </label>
            <input
              type="number"
              name="displayOrder"
              defaultValue={0}
              min={0}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Instagram URL (HTTPS)
            </label>
            <input
              type="url"
              name="instagramUrl"
              placeholder="https://instagram.com/..."
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              YouTube URL (HTTPS)
            </label>
            <input
              type="url"
              name="youtubeUrl"
              placeholder="https://youtube.com/@..."
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            Short Bio
          </label>
          <textarea
            name="bio"
            rows={2}
            placeholder="Brief introduction about the artist..."
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
          />
        </div>

        <CloudinaryUploadField
          name="imageUrl"
          subfolder="artists"
          label="Artist Portrait Photo (Cloudinary)"
        />

        <label className="flex items-center gap-2 text-sm text-slate-300">
          <input
            type="checkbox"
            name="isHeadliner"
            className="h-4 w-4 accent-[#d9a756]"
          />
          Highlight as Headliner
        </label>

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
          {isPending ? "Saving..." : "Add Artist"}
        </button>
      </form>

      <div className="space-y-3">
        <h2 className="text-base font-semibold text-white">
          Current Lineup ({artists.length})
        </h2>
        {artists.length === 0 ? (
          <p className="rounded-2xl border border-slate-800 bg-[#0e1119] p-6 text-sm text-slate-400">
            No artists added yet.
          </p>
        ) : (
          artists.map((artist) => (
            <div
              key={artist.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800 bg-[#0e1119] p-5 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-white">{artist.name}</h3>
                  {artist.isHeadliner && (
                    <span className="rounded-full bg-[#d9a756]/20 px-2.5 py-0.5 text-[10px] font-semibold text-[#f0cf90] uppercase">
                      Headliner
                    </span>
                  )}
                  {!artist.isVisible && (
                    <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-[10px] text-slate-400 uppercase">
                      Hidden
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  {artist.role} · Order #{artist.displayOrder}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={mutating}
                  onClick={() => {
                    startTransition(async () => {
                      await toggleArtistVisibilityAction(
                        artist.id,
                        !artist.isVisible
                      );
                    });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-slate-300 hover:text-white"
                >
                  {artist.isVisible ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" /> Hide
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" /> Show
                    </>
                  )}
                </button>

                <button
                  type="button"
                  disabled={mutating}
                  onClick={() => {
                    if (confirm(`Remove "${artist.name}" from lineup?`)) {
                      startTransition(async () => {
                        await deleteArtistAction(artist.id);
                      });
                    }
                  }}
                  className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-2 text-rose-300 hover:bg-rose-500/20"
                  title="Delete artist"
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
