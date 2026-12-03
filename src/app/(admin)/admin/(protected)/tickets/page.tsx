import { asc } from "drizzle-orm";
import { getDb } from "@/db";
import { ticketPrices } from "@/db/schema";
import { TicketManagerClient } from "@/components/admin/TicketManagerClient";

export const dynamic = "force-dynamic";

export default async function AdminTicketsPage() {
  const allTickets = await getDb()
    .select()
    .from(ticketPrices)
    .orderBy(asc(ticketPrices.displayOrder), asc(ticketPrices.priceLkr));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Ticket Prices</h1>
        <p className="mt-1 text-sm text-slate-400">
          Add ticket categories and LKR prices. Every card automatically links
          to your Tickets Ministry event page.
        </p>
      </div>
      <TicketManagerClient tickets={allTickets} />
    </div>
  );
}
