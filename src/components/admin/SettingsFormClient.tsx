"use client";

import { useActionState } from "react";
import { Save, CheckCircle2, AlertCircle } from "lucide-react";
import { saveSiteSettingsAction, type ActionState } from "@/app/actions/admin";
import type { SiteSettingsRecord } from "@/db/schema";
import { CloudinaryUploadField } from "./CloudinaryUploadField";

const initialState: ActionState = { ok: false, message: "" };

export function SettingsFormClient({
  settings,
}: {
  settings: SiteSettingsRecord;
}) {
  const [state, formAction, isPending] = useActionState(
    saveSiteSettingsAction,
    initialState
  );

  return (
    <form
      action={formAction}
      className="space-y-6 rounded-2xl border border-slate-800 bg-[#0e1119] p-6"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            Concert Title *
          </label>
          <input
            name="concertTitle"
            required
            defaultValue={settings.concertTitle}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            Tagline *
          </label>
          <input
            name="tagline"
            required
            defaultValue={settings.tagline}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium text-slate-300">
          Hero Description *
        </label>
        <textarea
          name="heroDescription"
          required
          rows={3}
          defaultValue={settings.heroDescription}
          className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
        />
      </div>

      <CloudinaryUploadField
        name="heroImageUrl"
        subfolder="hero"
        label="Homepage Hero Banner Image (Cloudinary)"
        defaultValue={settings.heroImageUrl ?? ""}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            Contact Email
          </label>
          <input
            type="email"
            name="contactEmail"
            defaultValue={settings.contactEmail ?? ""}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            Contact Phone
          </label>
          <input
            name="contactPhone"
            defaultValue={settings.contactPhone ?? ""}
            placeholder="+94 77 123 4567"
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            WhatsApp Number (for ticket inquiries)
          </label>
          <input
            name="whatsappNumber"
            defaultValue={settings.whatsappNumber ?? ""}
            placeholder="+94771234567"
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            Instagram URL (HTTPS)
          </label>
          <input
            type="url"
            name="instagramUrl"
            defaultValue={settings.instagramUrl ?? ""}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            Facebook URL (HTTPS)
          </label>
          <input
            type="url"
            name="facebookUrl"
            defaultValue={settings.facebookUrl ?? ""}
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
            defaultValue={settings.youtubeUrl ?? ""}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            TikTok URL (HTTPS)
          </label>
          <input
            type="url"
            name="tiktokUrl"
            defaultValue={settings.tiktokUrl ?? ""}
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
        className="inline-flex items-center gap-2 rounded-xl bg-[#d9a756] px-6 py-2.5 text-xs font-semibold text-[#08070b] transition hover:brightness-110 disabled:opacity-60"
      >
        <Save className="h-4 w-4" />
        {isPending ? "Saving..." : "Save Site Settings"}
      </button>
    </form>
  );
}
