import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminAction } from "@/lib/auth-guard";
import { createSignedUploadParams } from "@/lib/cloudinary";
import { checkRateLimit } from "@/lib/rate-limit";
import { getClientIp } from "@/lib/security";

const requestSchema = z.object({
  subfolder: z.enum(["posters", "artists", "gallery", "hero"]).default("gallery"),
});

export async function POST(request: NextRequest) {
  try {
    const admin = await requireAdminAction();

    const ip = getClientIp(request.headers);
    const rate = checkRateLimit(`cloudinary-sign:${admin.id}:${ip}`, {
      limit: 30,
      windowMs: 60_000,
    });

    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many upload requests. Please wait a minute." },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => ({}));
    const parsed = requestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid upload folder specified." },
        { status: 400 }
      );
    }

    const signed = createSignedUploadParams(parsed.data.subfolder);
    return NextResponse.json(signed, {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to sign upload.";
    if (message.startsWith("UNAUTHORIZED")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json(
      { error: "Upload signing unavailable. Check Cloudinary configuration." },
      { status: 500 }
    );
  }
}
