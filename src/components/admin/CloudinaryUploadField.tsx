"use client";

import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Trash2,
  Upload,
} from "lucide-react";

interface CloudinaryUploadFieldProps {
  name: string;
  publicIdFieldName?: string;
  subfolder: "posters" | "artists" | "gallery" | "hero";
  label: string;
  defaultValue?: string;
  placeholder?: string;
}

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export function CloudinaryUploadField({
  name,
  publicIdFieldName,
  subfolder,
  label,
  defaultValue = "",
  placeholder = "https://res.cloudinary.com/...",
}: CloudinaryUploadFieldProps) {
  const [url, setUrl] = useState(defaultValue);
  const [publicId, setPublicId] = useState("");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploaded, setUploaded] = useState(false);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setUploaded(false);

    if (!file.type.startsWith("image/")) {
      setError("Only image files (JPG, PNG, WebP, AVIF) are allowed.");
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setError("Image must be smaller than 10 MB.");
      return;
    }

    setUploading(true);
    try {
      const signRes = await fetch("/api/admin/cloudinary-signature", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subfolder }),
      });

      const signData = await signRes.json();
      if (!signRes.ok) {
        throw new Error(signData.error || "Unable to authorize upload.");
      }

      const formData = new FormData();
      formData.append("file", file);
      formData.append("api_key", signData.apiKey);
      formData.append("timestamp", String(signData.timestamp));
      formData.append("folder", signData.folder);
      formData.append("allowed_formats", signData.allowedFormats);
      formData.append("signature", signData.signature);

      const uploadRes = await fetch(
        `https://api.cloudinary.com/v1_1/${signData.cloudName}/image/upload`,
        {
          method: "POST",
          body: formData,
        }
      );

      const uploadData = await uploadRes.json();
      if (!uploadRes.ok || !uploadData.secure_url) {
        throw new Error(
          uploadData.error?.message || "Cloudinary upload failed."
        );
      }

      setUrl(uploadData.secure_url);
      setPublicId(uploadData.public_id || "");
      setUploaded(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-2.5">
      <label className="block text-sm font-semibold text-[#351120]">
        {label}
      </label>

      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="url"
          name={name}
          value={url}
          onChange={(e) => {
            setUrl(e.target.value);
            setUploaded(false);
          }}
          placeholder={placeholder}
          className="w-full rounded-xl border border-[#d9c8d0] bg-white px-3.5 py-2.5 text-sm text-[#261019] placeholder:text-[#9c7f8c] focus:border-[#8b1840] focus:ring-2 focus:ring-[#8b1840]/15 focus:outline-none"
        />

        {publicIdFieldName && (
          <input type="hidden" name={publicIdFieldName} value={publicId} />
        )}

        <label className="inline-flex min-h-[42px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#8b1840]/25 bg-[#fdf0f5] px-4 py-2 text-center text-xs font-semibold whitespace-nowrap text-[#7c1438] transition hover:bg-[#fae2ec] sm:w-auto">
          {uploading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Upload className="h-4 w-4" />
          )}
          {uploading ? "Uploading..." : "Upload Image"}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            onChange={handleFileChange}
            disabled={uploading}
            className="hidden"
          />
        </label>
      </div>

      {/* Live Image Preview */}
      {url && url.startsWith("https://") && (
        <div className="flex items-center gap-3 rounded-xl border border-[#e7dae0] bg-[#fcf9fa] p-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={url}
            alt="Preview"
            className="h-14 w-20 shrink-0 rounded-lg border border-[#e7dae0] object-cover"
          />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-[#351120]">
              Image Selected
            </p>
            <p className="truncate text-[11px] text-[#7c5566]">{url}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              setUrl("");
              setPublicId("");
              setUploaded(false);
            }}
            className="shrink-0 rounded-lg border border-rose-200 bg-rose-50 p-2 text-rose-700 transition hover:bg-rose-100"
            title="Remove image"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {uploaded && (
        <p className="flex items-center gap-1.5 text-xs font-medium text-emerald-700">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          Image uploaded to Cloudinary successfully! Remember to click Save.
        </p>
      )}
      {error && (
        <p className="flex items-center gap-1.5 text-xs font-medium text-rose-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}
