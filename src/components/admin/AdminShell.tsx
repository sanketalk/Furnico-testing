"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  FolderTree,
  Inbox,
  Hammer,
  FileText,
  LogOut,
  Menu,
  X,
  ExternalLink,
} from "lucide-react";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/categories", label: "Categories", icon: FolderTree },
  { href: "/admin/enquiries", label: "Enquiries", icon: Inbox },
  { href: "/admin/custom-enquiries", label: "Custom Furniture", icon: Hammer },
  { href: "/admin/content", label: "Content & SEO", icon: FileText },
];

export function AdminShell({
  adminName,
  adminRole,
  children,
}: {
  adminName: string;
  adminRole: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);

  async function handleSignOut() {
    try {
      const supabase = createBrowserSupabaseClient();
      await supabase.auth.signOut();
    } catch {}
    router.push("/admin/login");
    router.refresh();
  }

  const navContent = (
    <div className="flex h-full flex-col justify-between p-5">
      <div>
        <div className="border-b border-[#EFECE4] pb-4">
          <Link href="/" className="font-serif text-xl font-semibold text-[#242424]">
            FURNICO
          </Link>
          <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-widest text-[#E87524]">
            Showroom Admin
          </p>
        </div>

        <nav className="mt-5 space-y-1">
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
                onClick={() => setDrawerOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition ${
                  active
                    ? "bg-[#242424] text-white"
                    : "text-[#5C5954] hover:bg-[#F7F5F0] hover:text-[#242424]"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-3 border-t border-[#EFECE4] pt-4 text-xs">
        <div>
          <p className="font-semibold text-[#242424]">{adminName}</p>
          <p className="capitalize text-[#777777]">{adminRole}</p>
        </div>
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-1.5 text-[#5C5954] hover:text-[#E87524]"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          View Live Website
        </Link>
        <button
          type="button"
          onClick={handleSignOut}
          className="flex w-full items-center gap-2 rounded-lg border border-[#E6E1D6] px-3 py-2 text-xs font-semibold text-[#242424] hover:border-red-300 hover:text-red-600"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F7F5F0]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-[#E6E1D6] bg-white lg:block">
        {navContent}
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Mobile Top Bar */}
        <header className="flex h-14 items-center justify-between border-b border-[#E6E1D6] bg-white px-4 lg:hidden">
          <span className="font-serif text-lg font-semibold text-[#242424]">
            FURNICO ADMIN
          </span>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open admin menu"
            className="rounded-lg p-2 text-[#242424]"
          >
            <Menu className="h-5 w-5" />
          </button>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/45"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="relative z-10 w-64 bg-white shadow-xl">
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close admin menu"
              className="absolute right-3 top-3 rounded-lg p-1.5 text-[#777777]"
            >
              <X className="h-5 w-5" />
            </button>
            {navContent}
          </div>
        </div>
      )}
    </div>
  );
}
