"use client";

import { useActionState, useTransition } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Mic2,
  Plus,
  Trash2,
} from "lucide-react";
import {
  createArtistAction,
  deleteArtistAction,
  toggleArtistVisibilityAction,
  type ActionState,
} from "@/app/actions/admin";
import type { ArtistRecord } from "@/db/schema";
import { CloudinaryUploadField } from "./CloudinaryUploadField";

const initialState: ActionState = { ok: false, message: "" };

const INPUT_CLS =
  "w-full rounded-xl border border-[#d9c8d0] bg-white px-3.5 py-2.5 text-sm text-[#261019] placeholder:text-[#9c7f8c] focus:border-[#8b1840] focus:ring-2 focus:ring-[#8b1840]/15 focus:outline-none";

const LABEL_CLS = "mb-1.5 block text-sm font-semibold text-[#351120]";

export function ArtistManagerClient({ artists }: { artists: ArtistRecord[] }) {
  const [state, formAction, isPending] = useActionState(
    createArtistAction,
    initialState
  );
  const [mutating, startTransition] = useTransition();

  return (
    <div className="space-y-8 pb-8">
      <form
        action={formAction}
        className="space-y-5 rounded-2xl border border-[#e5d8de] bg-white p-5 shadow-xs sm:p-6"
      >
        <div className="border-b border-[#f0e5ea] pb-3.5">
          <h2 className="text-base font-bold text-[#350d1c]">
            Add Performing Artist
          </h2>
          <p className="mt-0.5 text-xs text-[#7c5566]">
            Upload artist photos and add them to the live lineup section.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className={LABEL_CLS}>Artist / Band Name *</label>
            <input
              name="name"
              required
              placeholder="Artist Name"
              className={INPUT_CLS}
            />
          </div>

          <div>
            <label className={LABEL_CLS}>Role *</label>
            <input
              name="role"
              required
              defaultValue="Featured Vocalist"
              className={INPUT_CLS}
            />
          </div>

          <div>
            <label className={LABEL_CLS}>Display Order</label>
            <input
              type="number"
              name="displayOrder"
              defaultValue={0}
              min={0}
              className={INPUT_CLS}
            />
          </div>
        </div>

        <div>
          <label className={LABEL_CLS}>Short Bio (Optional)</label>
          <textarea
            name="bio"
            rows={2}
            placeholder="Brief introduction..."
            className={INPUT_CLS}
          />
        </div>

        <CloudinaryUploadField
          name="imageUrl"
          subfolder="artists"
          label="Artist Portrait Photo (Cloudinary)"
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={LABEL_CLS}>Instagram URL (Optional)</label>
            <input
              type="url"
              name="instagramUrl"
              placeholder="https://instagram.com/..."
              className={INPUT_CLS}
            />
          </div>
          <div>
            <label className={LABEL_CLS}>YouTube URL (Optional)</label>
            <input
              type="url"
              name="youtubeUrl"
              placeholder="https://youtube.com/@..."
              className={INPUT_CLS}
            />
          </div>
        </div>

        <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#e5d8de] bg-[#fcf7f9] px-3.5 py-2.5 text-xs font-semibold text-[#47081e]">
          <input
            type="checkbox"
            name="isHeadliner"
            className="h-4 w-4 accent-[#7c1438]"
          />
          Mark as Headliner (Featured first with Headliner badge)
        </label>

        {state.message && (
          <p
            className={`flex items-center gap-2 text-sm font-semibold ${
              state.ok ? "text-emerald-700" : "text-rose-700"
            }`}
          >
            {state.ok ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0" />
            )}
            {state.message}
          </p>
        )}

        <div>
          <button
            type="submit"
            disabled={isPending}
            className="velvet-button inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-center text-sm font-semibold text-white transition active:scale-95 disabled:opacity-60 sm:w-auto"
          >
            <Plus className="h-4 w-4 shrink-0" />
            <span>{isPending ? "Adding..." : "Add Artist"}</span>
          </button>
        </div>
      </form>

      <div className="space-y-3">
        <h2 className="text-base font-bold text-[#350d1c]">
          Lineup ({artists.length})
        </h2>
        {artists.length === 0 ? (
          <p className="rounded-2xl border border-[#e5d8de] bg-white p-6 text-sm text-[#744b5c]">
            No artists added yet.
          </p>
        ) : (
          artists.map((artist) => (
            <div
              key={artist.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-[#e5d8de] bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:p-5"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                {artist.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={artist.imageUrl}
                    alt={artist.name}
                    className="h-12 w-12 shrink-0 rounded-xl border border-[#e5d8de] object-cover"
                  />
                ) : (
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#fdf0f5] text-[#9d174d]">
                    <Mic2 className="h-5 w-5" />
                  </span>
                )}

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="truncate font-bold text-[#350d1c]">
                      {artist.name}
                    </h3>
                    {artist.isHeadliner && (
                      <span className="rounded-full bg-[#7c1438] px-2.5 py-0.5 text-[10px] font-bold text-[#fff5e1] uppercase">
                        Headliner
                      </span>
                    )}
                    {!artist.isVisible && (
                      <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600 uppercase">
                        Hidden
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-[#744b5c]">
                    {artist.role} · Order #{artist.displayOrder}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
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
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#d9c8d0] bg-[#fcf9fa] px-3.5 py-2 text-xs font-semibold text-[#47081e] transition hover:bg-[#f6e8ee]"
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
                    if (confirm(`Remove "${artist.name}"?`)) {
                      startTransition(async () => {
                        await deleteArtistAction(artist.id);
                      });
                    }
                  }}
                  className="rounded-xl border border-rose-200 bg-rose-50 p-2.5 text-rose-700 transition hover:bg-rose-100"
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
