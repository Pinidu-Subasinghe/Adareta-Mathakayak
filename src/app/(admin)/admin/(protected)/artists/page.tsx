import { asc, desc } from "drizzle-orm";
import { getDb } from "@/db";
import { artists } from "@/db/schema";
import { ArtistManagerClient } from "@/components/admin/ArtistManagerClient";

export const dynamic = "force-dynamic";

export default async function AdminArtistsPage() {
  const allArtists = await getDb()
    .select()
    .from(artists)
    .orderBy(desc(artists.isHeadliner), asc(artists.displayOrder));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#350d1c] sm:text-3xl">
          Artist Lineup
        </h1>
        <p className="mt-1 text-sm text-[#744b5c]">
          Add, hide, or remove performing artists displayed on the Home Page.
        </p>
      </div>
      <ArtistManagerClient artists={allArtists} />
    </div>
  );
}
