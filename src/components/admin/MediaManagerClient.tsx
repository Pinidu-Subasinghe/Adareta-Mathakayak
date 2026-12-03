"use client";

import { useActionState, useState, useTransition } from "react";
import { Plus, Trash2, CheckCircle2, AlertCircle, Film, Image as ImageIcon } from "lucide-react";
import {
  createMediaItemAction,
  deleteMediaItemAction,
  type ActionState,
} from "@/app/actions/admin";
import type { EventRecord, MediaItemRecord } from "@/db/schema";
import { CloudinaryUploadField } from "./CloudinaryUploadField";

const initialState: ActionState = { ok: false, message: "" };

export function MediaManagerClient({
  media,
  events,
}: {
  media: MediaItemRecord[];
  events: EventRecord[];
}) {
  const [mediaType, setMediaType] = useState<"image" | "video">("image");
  const [state, formAction, isPending] = useActionState(
    createMediaItemAction,
    initialState
  );
  const [mutating, startTransition] = useTransition();

  return (
    <div className="space-y-8">
      <form
        action={formAction}
        className="space-y-5 rounded-2xl border border-slate-800 bg-[#0e1119] p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-semibold text-white">
            Add Gallery Photo or Video
          </h2>
          <div className="inline-flex rounded-xl border border-slate-700 bg-slate-950 p-1 text-xs">
            <button
              type="button"
              onClick={() => setMediaType("image")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-medium transition ${
                mediaType === "image"
                  ? "bg-[#d9a756] text-[#08070b]"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <ImageIcon className="h-3.5 w-3.5" /> Photo (Cloudinary)
            </button>
            <button
              type="button"
              onClick={() => setMediaType("video")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-medium transition ${
                mediaType === "video"
                  ? "bg-[#d9a756] text-[#08070b]"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Film className="h-3.5 w-3.5" /> Video (YouTube / Vimeo)
            </button>
          </div>
        </div>

        <input type="hidden" name="type" value={mediaType} />

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Title *
            </label>
            <input
              name="title"
              required
              placeholder="Stage Rehearsal Highlights"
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
              <option value="">General Gallery</option>
              {events.map((ev) => (
                <option key={ev.id} value={ev.id}>
                  {ev.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {mediaType === "image" ? (
          <CloudinaryUploadField
            name="url"
            publicIdFieldName="cloudinaryPublicId"
            subfolder="gallery"
            label="Photo Upload (Signed Cloudinary Upload) *"
          />
        ) : (
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              YouTube or Vimeo URL (HTTPS) *
            </label>
            <input
              type="url"
              name="url"
              required
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
            <p className="mt-1 text-[11px] text-slate-400">
              Automatically converted into a privacy-enhanced, CSP-safe embed URL.
            </p>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Caption (Optional)
            </label>
            <input
              name="caption"
              placeholder="Captured live during soundcheck"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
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
          {isPending ? "Adding..." : "Add to Gallery"}
        </button>
      </form>

      <div className="space-y-3">
        <h2 className="text-base font-semibold text-white">
          Gallery Items ({media.length})
        </h2>
        {media.length === 0 ? (
          <p className="rounded-2xl border border-slate-800 bg-[#0e1119] p-6 text-sm text-slate-400">
            No photos or videos uploaded yet.
          </p>
        ) : (
          media.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800 bg-[#0e1119] p-5 sm:flex-row sm:items-center"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-[10px] font-semibold text-[#f0cf90] uppercase">
                    {item.type}
                  </span>
                  <h3 className="truncate font-semibold text-white">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-1 truncate text-xs text-slate-400">
                  {item.url}
                </p>
              </div>

              <button
                type="button"
                disabled={mutating}
                onClick={() => {
                  if (confirm(`Delete "${item.title}"?`)) {
                    startTransition(async () => {
                      await deleteMediaItemAction(item.id);
                    });
                  }
                }}
                className="self-start rounded-xl border border-rose-500/30 bg-rose-500/10 p-2 text-rose-300 hover:bg-rose-500/20 sm:self-auto"
                title="Delete media item"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
