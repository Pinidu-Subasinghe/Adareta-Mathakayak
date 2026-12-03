import { asc, desc } from "drizzle-orm";
import { getDb } from "@/db";
import { events, mediaItems } from "@/db/schema";
import { MediaManagerClient } from "@/components/admin/MediaManagerClient";

export const dynamic = "force-dynamic";

export default async function AdminMediaPage() {
  const db = getDb();
  const [allMedia, allEvents] = await Promise.all([
    db
      .select()
      .from(mediaItems)
      .orderBy(asc(mediaItems.displayOrder), desc(mediaItems.createdAt)),
    db.select().from(events).orderBy(desc(events.createdAt)),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Media Gallery</h1>
        <p className="mt-1 text-sm text-slate-400">
          Upload concert photos via signed Cloudinary requests or embed YouTube
          &amp; Vimeo highlight videos safely.
        </p>
      </div>
      <MediaManagerClient media={allMedia} events={allEvents} />
    </div>
  );
}
