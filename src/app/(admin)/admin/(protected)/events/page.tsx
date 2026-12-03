import { desc } from "drizzle-orm";
import { getDb } from "@/db";
import { events } from "@/db/schema";
import { EventManagerClient } from "@/components/admin/EventManagerClient";

export const dynamic = "force-dynamic";

export default async function AdminEventsPage() {
  const allEvents = await getDb()
    .select()
    .from(events)
    .orderBy(desc(events.createdAt));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Concert Events</h1>
        <p className="mt-1 text-sm text-slate-400">
          Add, publish, or update concert dates, venues, posters, and teaser videos.
        </p>
      </div>
      <EventManagerClient events={allEvents} />
    </div>
  );
}
