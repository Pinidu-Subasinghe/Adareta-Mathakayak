import { asc, desc } from "drizzle-orm";
import { getDb } from "@/db";
import { artists, events } from "@/db/schema";
import { ArtistManagerClient } from "@/components/admin/ArtistManagerClient";

export const dynamic = "force-dynamic";

export default async function AdminArtistsPage() {
  const db = getDb();
  const [allArtists, allEvents] = await Promise.all([
    db
      .select()
      .from(artists)
      .orderBy(desc(artists.isHeadliner), asc(artists.displayOrder)),
    db.select().from(events).orderBy(desc(events.createdAt)),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Artist Lineup</h1>
        <p className="mt-1 text-sm text-slate-400">
          Manage performers, headliners, portraits, and lineup visibility.
        </p>
      </div>
      <ArtistManagerClient artists={allArtists} events={allEvents} />
    </div>
  );
}
