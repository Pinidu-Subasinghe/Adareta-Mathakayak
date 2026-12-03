import { asc, desc } from "drizzle-orm";
import { getDb } from "@/db";
import { events, ticketTiers } from "@/db/schema";
import { TicketManagerClient } from "@/components/admin/TicketManagerClient";

export const dynamic = "force-dynamic";

export default async function AdminTicketsPage() {
  const db = getDb();
  const [allTickets, allEvents] = await Promise.all([
    db
      .select()
      .from(ticketTiers)
      .orderBy(asc(ticketTiers.displayOrder), asc(ticketTiers.priceLkr)),
    db.select().from(events).orderBy(desc(events.createdAt)),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Ticket Tiers</h1>
        <p className="mt-1 text-sm text-slate-400">
          Manage ticket categories, LKR pricing, perks, and availability status.
          Schema is ready for future online payment integration.
        </p>
      </div>
      <TicketManagerClient tickets={allTickets} events={allEvents} />
    </div>
  );
}
