import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { siteSettings, type SiteSettingsRecord } from "@/db/schema";
import { SettingsFormClient } from "@/components/admin/SettingsFormClient";

export const dynamic = "force-dynamic";

const FALLBACK: SiteSettingsRecord = {
  id: "default",
  concertTitle: "Adareta Mathakayak",
  tagline: "Live in Concert — An Unforgettable Musical Evening",
  heroDescription:
    "Join us for a soulful celebration of timeless melodies, live orchestration, and unforgettable performances.",
  heroImageUrl: null,
  heroVideoUrl: null,
  contactEmail: null,
  contactPhone: null,
  whatsappNumber: null,
  instagramUrl: null,
  facebookUrl: null,
  youtubeUrl: null,
  tiktokUrl: null,
  updatedAt: new Date(),
};

export default async function AdminSettingsPage() {
  const [row] = await getDb()
    .select()
    .from(siteSettings)
    .where(eq(siteSettings.id, "default"))
    .limit(1);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Site Settings</h1>
        <p className="mt-1 text-sm text-slate-400">
          Update the homepage hero branding, contact details, WhatsApp inquiry
          number, and social media links.
        </p>
      </div>
      <SettingsFormClient settings={row ?? FALLBACK} />
    </div>
  );
}
