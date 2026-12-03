import "server-only";
import { v2 as cloudinary } from "cloudinary";
import { getServerEnv, isCloudinaryConfigured } from "@/lib/env";

const BASE_UPLOAD_FOLDER = "adareta-mathakayak";
const ALLOWED_SUBFOLDERS = new Set(["artists", "gallery", "hero"]);

function configureCloudinary() {
  if (!isCloudinaryConfigured()) {
    throw new Error(
      "Cloudinary is not configured. Set NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in .env."
    );
  }
  const env = getServerEnv();
  cloudinary.config({
    cloud_name: env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
    api_key: env.CLOUDINARY_API_KEY,
    api_secret: env.CLOUDINARY_API_SECRET,
    secure: true,
  });
  return env;
}

/**
 * Generates a short-lived server-signed Cloudinary upload signature.
 * Only callable by authenticated admins; API secret never leaves the server.
 */
export function createSignedUploadParams(subfolder: string = "gallery") {
  const env = configureCloudinary();
  const safeSubfolder = ALLOWED_SUBFOLDERS.has(subfolder)
    ? subfolder
    : "gallery";
  const folder = `${BASE_UPLOAD_FOLDER}/${safeSubfolder}`;
  const timestamp = Math.floor(Date.now() / 1000);

  const paramsToSign = {
    folder,
    timestamp,
    allowed_formats: "jpg,jpeg,png,webp,avif",
  };

  const signature = cloudinary.utils.api_sign_request(
    paramsToSign,
    env.CLOUDINARY_API_SECRET!
  );

  return {
    cloudName: env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME!,
    apiKey: env.CLOUDINARY_API_KEY!,
    timestamp,
    folder,
    allowedFormats: paramsToSign.allowed_formats,
    signature,
  };
}

/**
 * Securely deletes an uploaded asset from Cloudinary when removed from Admin Panel.
 */
export async function deleteCloudinaryAsset(publicId: string) {
  if (!isCloudinaryConfigured()) return;
  configureCloudinary();
  await cloudinary.uploader.destroy(publicId, { resource_type: "image" });
}
