"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ExternalLink,
  Image as ImageIcon,
  LayoutTemplate,
  LogOut,
  Mic2,
  ShieldCheck,
  Ticket,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/admin", label: "Home Page Sections", icon: LayoutTemplate },
  { href: "/admin/tickets", label: "Ticket Prices", icon: Ticket },
  { href: "/admin/artists", label: "Artist Lineup", icon: Mic2 },
  { href: "/admin/media", label: "Gallery", icon: ImageIcon },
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
    <aside className="flex w-full shrink-0 flex-col justify-between border-b border-slate-800 bg-[#0b0d13] p-4 sm:p-5 lg:min-h-screen lg:w-64 lg:border-r lg:border-b-0">
      <div>
        <div className="mb-4 flex items-center justify-between gap-3 px-1 lg:mb-8 lg:px-2">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#d9a756]/40 bg-[#d9a756]/15 text-[#f0cf90]">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">
                Site Editor
              </p>
              <p className="truncate text-[11px] text-slate-400">
                Adareta Mathakayak
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1.5 text-[11px] font-medium whitespace-nowrap text-slate-300 hover:text-white"
            >
              Live
              <ExternalLink className="h-3 w-3 shrink-0" />
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              aria-label="Sign out"
              className="inline-flex items-center justify-center rounded-lg border border-rose-500/30 bg-rose-500/10 p-1.5 text-rose-300"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <nav className="flex flex-row gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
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
                  "flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2 text-xs font-medium whitespace-nowrap transition sm:text-sm lg:py-2.5",
                  active
                    ? "bg-[#d9a756]/15 text-[#f8e5b8] ring-1 ring-[#d9a756]/35"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-6 hidden space-y-3 border-t border-slate-800 pt-5 lg:block">
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-slate-700 hover:text-white"
        >
          <span className="truncate">View Live Website</span>
          <ExternalLink className="h-3.5 w-3.5 shrink-0" />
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
          <LogOut className="h-3.5 w-3.5 shrink-0" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
