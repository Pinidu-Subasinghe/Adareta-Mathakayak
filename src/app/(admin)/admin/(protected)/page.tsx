import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { concertConfig } from "@/db/schema";
import { DEFAULT_CONCERT_CONFIG } from "@/lib/public-data";
import { PageSectionsFormClient } from "@/components/admin/PageSectionsFormClient";

export const dynamic = "force-dynamic";

export default async function AdminHomeSectionsPage() {
  const [row] = await getDb()
    .select()
    .from(concertConfig)
    .where(eq(concertConfig.id, "default"))
    .limit(1);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">
          Home Page Sections
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Update the Hero, Countdown, Date &amp; Time, Tickets Ministry link,
          Location, and Contact details without writing code.
        </p>
      </div>

      <PageSectionsFormClient config={row ?? DEFAULT_CONCERT_CONFIG} />
    </div>
  );
}
