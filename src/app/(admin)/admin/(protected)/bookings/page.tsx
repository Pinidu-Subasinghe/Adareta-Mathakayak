import { asc, desc } from "drizzle-orm";
import { getDb } from "@/db";
import { ticketBookings, ticketTiers } from "@/db/schema";
import { BookingManagerClient } from "@/components/admin/BookingManagerClient";

export const dynamic = "force-dynamic";

export default async function AdminBookingsPage() {
  const db = getDb();
  const [allBookings, allTiers] = await Promise.all([
    db
      .select()
      .from(ticketBookings)
      .orderBy(desc(ticketBookings.createdAt))
      .limit(200),
    db
      .select()
      .from(ticketTiers)
      .orderBy(asc(ticketTiers.displayOrder), asc(ticketTiers.priceLkr)),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">
          Bookings, Gate Handover &amp; Refunds
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Manage online ticket bookings, record physical ticket book serials
          handed out at the gate counter, and process refunds safely with
          automatic quota restoration.
        </p>
      </div>
      <BookingManagerClient bookings={allBookings} tiers={allTiers} />
    </div>
  );
}
