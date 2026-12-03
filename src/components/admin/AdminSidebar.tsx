"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Calendar,
  ExternalLink,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Mic2,
  QrCode,
  Settings,
  ShieldCheck,
  Ticket,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/events", label: "Events", icon: Calendar },
  { href: "/admin/artists", label: "Artist Lineup", icon: Mic2 },
  { href: "/admin/tickets", label: "Ticket Tiers", icon: Ticket },
  { href: "/admin/bookings", label: "Bookings & Gate", icon: QrCode },
  { href: "/admin/media", label: "Media Gallery", icon: ImageIcon },
  { href: "/admin/settings", label: "Site Settings", icon: Settings },
];

export function AdminSidebar({
  adminName,
  adminEmail,
}: {
  adminName: string;
  adminEmail: string;
}) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleSignOut() {
    await authClient.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <aside className="flex w-full flex-col justify-between border-b border-slate-800 bg-[#0b0d13] p-5 lg:min-h-screen lg:w-64 lg:border-r lg:border-b-0">
      <div>
        <div className="mb-8 flex items-center gap-3 px-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#d9a756]/40 bg-[#d9a756]/15 text-[#f0cf90]">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-white">Control Panel</p>
            <p className="text-[11px] text-slate-400">Adareta Mathakayak</p>
          </div>
        </div>

        <nav className="flex flex-row gap-1 overflow-x-auto lg:flex-col">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex shrink-0 items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition",
                  active
                    ? "bg-[#d9a756]/15 text-[#f8e5b8] ring-1 ring-[#d9a756]/35"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-6 space-y-3 border-t border-slate-800 pt-5">
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/60 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-slate-700 hover:text-white"
        >
          View Live Website
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>

        <div className="px-2">
          <p className="truncate text-xs font-semibold text-white">
            {adminName}
          </p>
          <p className="truncate text-[11px] text-slate-400">{adminEmail}</p>
        </div>

        <button
          type="button"
          onClick={handleSignOut}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-300 transition hover:bg-rose-500/20"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
