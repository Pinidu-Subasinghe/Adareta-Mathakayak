import { asc, desc } from "drizzle-orm";
import { getDb } from "@/db";
import { mediaItems } from "@/db/schema";
import { MediaManagerClient } from "@/components/admin/MediaManagerClient";

export const dynamic = "force-dynamic";

export default async function AdminMediaPage() {
  const allMedia = await getDb()
    .select()
    .from(mediaItems)
    .orderBy(asc(mediaItems.displayOrder), desc(mediaItems.createdAt));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#350d1c] sm:text-3xl">
          Gallery
        </h1>
        <p className="mt-1 text-sm text-[#744b5c]">
          Upload concert photos via Cloudinary or embed YouTube/Vimeo highlight
          videos.
        </p>
      </div>
      <MediaManagerClient media={allMedia} />
    </div>
  );
}
