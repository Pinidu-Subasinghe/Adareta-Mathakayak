import Link from "next/link";
import { count, desc } from "drizzle-orm";
import {
  Calendar,
  CheckCircle2,
  Image as ImageIcon,
  Mic2,
  QrCode,
  Shield,
  Ticket,
  AlertTriangle,
} from "lucide-react";
import { getDb } from "@/db";
import {
  artists,
  auditLogs,
  events,
  mediaItems,
  ticketBookings,
  ticketTiers,
} from "@/db/schema";
import { isCloudinaryConfigured } from "@/lib/env";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const db = getDb();

  const [
    [eventCount],
    [artistCount],
    [ticketCount],
    [bookingCount],
    [mediaCount],
    recentLogs,
  ] = await Promise.all([
    db.select({ total: count() }).from(events),
    db.select({ total: count() }).from(artists),
    db.select({ total: count() }).from(ticketTiers),
    db.select({ total: count() }).from(ticketBookings),
    db.select({ total: count() }).from(mediaItems),
    db.select().from(auditLogs).orderBy(desc(auditLogs.createdAt)).limit(10),
  ]);

  const cloudinaryReady = isCloudinaryConfigured();

  const stats = [
    {
      label: "Concert Events",
      value: eventCount?.total ?? 0,
      href: "/admin/events",
      icon: Calendar,
    },
    {
      label: "Artists in Lineup",
      value: artistCount?.total ?? 0,
      href: "/admin/artists",
      icon: Mic2,
    },
    {
      label: "Ticket Tiers",
      value: ticketCount?.total ?? 0,
      href: "/admin/tickets",
      icon: Ticket,
    },
    {
      label: "Bookings & Gate",
      value: bookingCount?.total ?? 0,
      href: "/admin/bookings",
      icon: QrCode,
    },
    {
      label: "Media Gallery",
      value: mediaCount?.total ?? 0,
      href: "/admin/media",
      icon: ImageIcon,
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-white">
          Control Panel Overview
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Manage your Adareta Mathakayak concert website without touching code.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="rounded-2xl border border-slate-800 bg-[#0e1119] p-5 transition hover:border-[#d9a756]/40"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400">
                  {stat.label}
                </span>
                <Icon className="h-4 w-4 text-[#d9a756]" />
              </div>
              <p className="mt-3 text-3xl font-bold text-white">{stat.value}</p>
            </Link>
          );
        })}
      </div>

      {/* Security & Integration Status */}
      <div className="rounded-2xl border border-slate-800 bg-[#0e1119] p-6">
        <div className="mb-4 flex items-center gap-2">
          <Shield className="h-5 w-5 text-emerald-400" />
          <h2 className="text-base font-semibold text-white">
            Security &amp; Integration Health
          </h2>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-3.5 text-xs">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            <div>
              <p className="font-medium text-slate-200">
                Neon PostgreSQL + Drizzle ORM
              </p>
              <p className="text-slate-400">
                Connected over TLS with parameterized queries
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-3.5 text-xs">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            <div>
              <p className="font-medium text-slate-200">
                Better Auth RBAC + Audit Trail
              </p>
              <p className="text-slate-400">
                HttpOnly cookies, rate limiting, and admin-only mutations
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-3.5 text-xs">
            {cloudinaryReady ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            ) : (
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400" />
            )}
            <div>
              <p className="font-medium text-slate-200">
                Cloudinary Signed Image Uploads
              </p>
              <p className="text-slate-400">
                {cloudinaryReady
                  ? "Configured with server-signed upload endpoint"
                  : "Set Cloudinary keys in .env to enable direct uploads"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-3.5 text-xs">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            <div>
              <p className="font-medium text-slate-200">
                Strict CSP &amp; HTTP Security Headers
              </p>
              <p className="text-slate-400">
                HSTS, X-Frame-Options DENY, safe YouTube/Vimeo embed allowlist
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Security Audit Logs */}
      <div className="rounded-2xl border border-slate-800 bg-[#0e1119] p-6">
        <h2 className="mb-4 text-base font-semibold text-white">
          Recent Admin Activity (Audit Log)
        </h2>

        {recentLogs.length === 0 ? (
          <p className="text-sm text-slate-400">
            No admin changes logged yet. Any creation, edit, or deletion will be
            recorded here automatically.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-800 text-slate-400">
                <tr>
                  <th className="py-2.5 pr-4 font-medium">Action</th>
                  <th className="py-2.5 pr-4 font-medium">Actor</th>
                  <th className="py-2.5 pr-4 font-medium">IP Address</th>
                  <th className="py-2.5 font-medium">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70 text-slate-300">
                {recentLogs.map((log) => (
                  <tr key={log.id}>
                    <td className="py-2.5 pr-4 font-mono text-[#f0cf90]">
                      {log.action}
                    </td>
                    <td className="py-2.5 pr-4">{log.actorEmail}</td>
                    <td className="py-2.5 pr-4 font-mono text-slate-400">
                      {log.ipAddress || "unknown"}
                    </td>
                    <td className="py-2.5 text-slate-400">
                      {new Intl.DateTimeFormat("en-LK", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      }).format(new Date(log.createdAt))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
