const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;
const VIMEO_ID_REGEX = /^\d{6,12}$/;

/**
 * Removes ASCII control characters and trims whitespace.
 */
export function sanitizeText(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F]/g, "").trim();
}

/**
 * Validates that a URL strictly uses HTTPS (blocks javascript:, data:, etc.).
 */
export function isSafeHttpsUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Validates that an image URL is an HTTPS URL from Cloudinary or YouTube thumbnails.
 */
export function isTrustedMediaUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    if (parsed.protocol !== "https:") return false;
    const allowedHosts = new Set([
      "res.cloudinary.com",
      "i.ytimg.com",
      "img.youtube.com",
    ]);
    return allowedHosts.has(parsed.hostname);
  } catch {
    return false;
  }
}

/**
 * Converts a YouTube or Vimeo link into a privacy-enhanced, strict embed URL.
 * Rejects all other hosts to prevent unsafe iframe injection.
 */
export function extractSafeVideoEmbedUrl(input: string): string | null {
  try {
    const parsed = new URL(input.trim());
    if (parsed.protocol !== "https:") return null;

    const host = parsed.hostname.replace(/^www\./, "");

    if (host === "youtu.be") {
      const id = parsed.pathname.slice(1).split("/")[0] ?? "";
      if (YOUTUBE_ID_REGEX.test(id)) {
        return `https://www.youtube-nocookie.com/embed/${id}`;
      }
      return null;
    }

    if (host === "youtube.com" || host === "youtube-nocookie.com") {
      let id = parsed.searchParams.get("v") ?? "";
      if (!id && parsed.pathname.startsWith("/embed/")) {
        id = parsed.pathname.split("/")[2] ?? "";
      }
      if (!id && parsed.pathname.startsWith("/shorts/")) {
        id = parsed.pathname.split("/")[2] ?? "";
      }
      if (YOUTUBE_ID_REGEX.test(id)) {
        return `https://www.youtube-nocookie.com/embed/${id}`;
      }
      return null;
    }

    if (host === "vimeo.com" || host === "player.vimeo.com") {
      const segments = parsed.pathname.split("/").filter(Boolean);
      const id = segments[segments.length - 1] ?? "";
      if (VIMEO_ID_REGEX.test(id)) {
        return `https://player.vimeo.com/video/${id}`;
      }
      return null;
    }

    return null;
  } catch {
    return null;
  }
}

/**
 * Extracts best-effort client IP for rate-limiting and audit logging.
 */
export function getClientIp(headersList: Headers): string {
  const forwarded = headersList.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = headersList.get("x-real-ip")?.trim();
  return realIp || "unknown";
}
