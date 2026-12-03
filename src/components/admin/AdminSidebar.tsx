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
  {
    href: "/admin",
    label: "Home Page Sections",
    hint: "Hero, Date, Link & Venue",
    icon: LayoutTemplate,
  },
  {
    href: "/admin/tickets",
    label: "Ticket Prices",
    hint: "Categories & LKR pricing",
    icon: Ticket,
  },
  {
    href: "/admin/artists",
    label: "Artist Lineup",
    hint: "Performers & headliners",
    icon: Mic2,
  },
  {
    href: "/admin/media",
    label: "Gallery",
    hint: "Photos & YouTube videos",
    icon: ImageIcon,
  },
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
    <aside className="sticky top-0 z-30 flex w-full shrink-0 flex-col justify-between border-b border-[#e5d8de] bg-white px-4 py-3.5 shadow-sm lg:h-screen lg:w-72 lg:border-r lg:border-b-0 lg:p-6">
      {/* Top Brand + Navigation */}
      <div className="flex min-h-0 flex-col">
        <div className="mb-3 flex items-center justify-between gap-3 lg:mb-7">
          <div className="flex min-w-0 items-center gap-3">
            <span className="velvet-gradient flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#fff5e1] shadow-sm">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-[#350d1c]">
                Site Control Panel
              </p>
              <p className="truncate text-xs text-[#7c5566]">
                Adareta Mathakayak
              </p>
            </div>
          </div>

          {/* Mobile Quick Actions */}
          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1 rounded-xl border border-[#decad3] bg-[#fdf6f9] px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-[#6b1031] transition hover:bg-[#f9e8ef]"
            >
              Live Site
              <ExternalLink className="h-3.5 w-3.5 shrink-0" />
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              aria-label="Sign out"
              className="inline-flex items-center gap-1 rounded-xl border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
            >
              <LogOut className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-row gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:gap-1.5 lg:overflow-y-auto lg:pb-0">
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
                  "flex shrink-0 items-center gap-3 rounded-xl px-3.5 py-2.5 transition",
                  active
                    ? "bg-[#7c1438] text-white shadow-md shadow-[#7c1438]/20"
                    : "text-[#4e2838] hover:bg-[#f9eff3] hover:text-[#6b1031]"
                )}
              >
                <Icon
                  className={cn(
                    "h-4 w-4 shrink-0",
                    active ? "text-[#f9c6da]" : "text-[#9c4c6b]"
                  )}
                />
                <div className="min-w-0">
                  <span className="block text-xs font-semibold whitespace-nowrap sm:text-sm">
                    {item.label}
                  </span>
                  <span
                    className={cn(
                      "hidden text-[11px] lg:block",
                      active ? "text-[#fbd5e5]" : "text-[#8d6676]"
                    )}
                  >
                    {item.hint}
                  </span>
                </div>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Pinned Desktop Footer (Never scrolls away!) */}
      <div className="mt-4 hidden space-y-3 border-t border-[#ece1e6] pt-4 lg:block">
        <Link
          href="/"
          target="_blank"
          className="flex w-full items-center justify-between gap-2 rounded-xl border border-[#dfcbd4] bg-[#fdf7fa] px-4 py-2.5 text-xs font-semibold text-[#5e0d29] transition hover:border-[#be185d]/40 hover:bg-[#fae9f0]"
        >
          <span>Open Live Website</span>
          <ExternalLink className="h-4 w-4 shrink-0 text-[#9d174d]" />
        </Link>

        <div className="rounded-xl bg-[#faf5f7] px-3.5 py-2.5">
          <p className="truncate text-xs font-bold text-[#350d1c]">
            {adminName}
          </p>
          <p className="truncate text-[11px] text-[#7c5566]">{adminEmail}</p>
        </div>

        <button
          type="button"
          onClick={handleSignOut}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
