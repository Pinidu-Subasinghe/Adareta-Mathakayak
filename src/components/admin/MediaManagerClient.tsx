"use client";

import { useActionState, useState, useTransition } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Film,
  Image as ImageIcon,
  Plus,
  Trash2,
} from "lucide-react";
import {
  createMediaItemAction,
  deleteMediaItemAction,
  type ActionState,
} from "@/app/actions/admin";
import type { MediaItemRecord } from "@/db/schema";
import { CloudinaryUploadField } from "./CloudinaryUploadField";

const initialState: ActionState = { ok: false, message: "" };

const INPUT_CLS =
  "w-full rounded-xl border border-[#d9c8d0] bg-white px-3.5 py-2.5 text-sm text-[#261019] placeholder:text-[#9c7f8c] focus:border-[#8b1840] focus:ring-2 focus:ring-[#8b1840]/15 focus:outline-none";

const LABEL_CLS = "mb-1.5 block text-sm font-semibold text-[#351120]";

export function MediaManagerClient({ media }: { media: MediaItemRecord[] }) {
  const [mediaType, setMediaType] = useState<"image" | "video">("image");
  const [state, formAction, isPending] = useActionState(
    createMediaItemAction,
    initialState
  );
  const [mutating, startTransition] = useTransition();

  return (
    <div className="space-y-8 pb-8">
      <form
        action={formAction}
        className="space-y-5 rounded-2xl border border-[#e5d8de] bg-white p-5 shadow-xs sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f0e5ea] pb-3.5">
          <div>
            <h2 className="text-base font-bold text-[#350d1c]">
              Add Photo or Video
            </h2>
            <p className="mt-0.5 text-xs text-[#7c5566]">
              Upload concert photos via Cloudinary or embed YouTube/Vimeo links.
            </p>
          </div>

          <div className="grid w-full grid-cols-2 rounded-xl border border-[#decad3] bg-[#fdf5f8] p-1 text-xs sm:inline-flex sm:w-auto">
            <button
              type="button"
              onClick={() => setMediaType("image")}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 font-semibold transition ${
                mediaType === "image"
                  ? "bg-[#7c1438] text-white shadow-xs"
                  : "text-[#6b394e] hover:text-[#350d1c]"
              }`}
            >
              <ImageIcon className="h-3.5 w-3.5 shrink-0" />
              <span>Photo</span>
            </button>
            <button
              type="button"
              onClick={() => setMediaType("video")}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 font-semibold transition ${
                mediaType === "video"
                  ? "bg-[#7c1438] text-white shadow-xs"
                  : "text-[#6b394e] hover:text-[#350d1c]"
              }`}
            >
              <Film className="h-3.5 w-3.5 shrink-0" />
              <span>Video</span>
            </button>
          </div>
        </div>

        <input type="hidden" name="type" value={mediaType} />

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label className={LABEL_CLS}>Title *</label>
            <input
              name="title"
              required
              placeholder="Stage Rehearsal Highlights"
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

        {mediaType === "image" ? (
          <CloudinaryUploadField
            name="url"
            publicIdFieldName="cloudinaryPublicId"
            subfolder="gallery"
            label="Photo Upload (Cloudinary) *"
          />
        ) : (
          <div>
            <label className={LABEL_CLS}>
              YouTube or Vimeo URL (HTTPS) *
            </label>
            <input
              type="url"
              name="url"
              required
              placeholder="https://www.youtube.com/watch?v=..."
              className={INPUT_CLS}
            />
          </div>
        )}

        <div>
          <label className={LABEL_CLS}>Caption (Optional)</label>
          <input
            name="caption"
            placeholder="Optional short caption..."
            className={INPUT_CLS}
          />
        </div>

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
            <span>{isPending ? "Adding..." : "Add to Gallery"}</span>
          </button>
        </div>
      </form>

      <div className="space-y-3">
        <h2 className="text-base font-bold text-[#350d1c]">
          Gallery ({media.length})
        </h2>
        {media.length === 0 ? (
          <p className="rounded-2xl border border-[#e5d8de] bg-white p-6 text-sm text-[#744b5c]">
            No photos or videos added yet.
          </p>
        ) : (
          media.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-[#e5d8de] bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:p-5"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                {item.type === "image" ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.url}
                    alt={item.title}
                    className="h-12 w-16 shrink-0 rounded-xl border border-[#e5d8de] object-cover"
                  />
                ) : (
                  <span className="flex h-12 w-16 shrink-0 items-center justify-center rounded-xl bg-[#fdf0f5] text-[#9d174d]">
                    <Film className="h-5 w-5" />
                  </span>
                )}

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#fdf0f5] px-2.5 py-0.5 text-[10px] font-bold text-[#7c1438] uppercase">
                      {item.type}
                    </span>
                    <h3 className="truncate font-bold text-[#350d1c]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-[#744b5c]">
                    {item.url}
                  </p>
                </div>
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
                className="self-start rounded-xl border border-rose-200 bg-rose-50 p-2.5 text-rose-700 transition hover:bg-rose-100 sm:self-auto"
                title="Delete media"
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
