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
        <h1 className="text-2xl font-bold text-[#350d1c] sm:text-3xl">
          Ticket Prices
        </h1>
        <p className="mt-1 text-sm text-[#744b5c]">
          Add ticket categories and LKR prices. Every card links directly to
          your Tickets Ministry event page.
        </p>
      </div>
      <TicketManagerClient tickets={allTickets} />
    </div>
  );
}
