"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Inbox,
  Users,
  FileText,
  Settings,
  Building2,
  Sliders,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import type { AdminRole } from "@/lib/constants";

interface AdminShellProps {
  admin: {
    fullName: string;
    email: string;
    role: AdminRole;
  };
  children: React.ReactNode;
}

const NAV_ITEMS = [
  {
    label: "Overview & Analytics",
    href: "/admin",
    icon: LayoutDashboard,
    roles: ["SUPER_ADMIN", "SALES_MANAGER", "CONTENT_EDITOR", "ANALYST"],
  },
  {
    label: "Enquiries Inbox",
    href: "/admin/enquiries",
    icon: Inbox,
    roles: ["SUPER_ADMIN", "SALES_MANAGER", "ANALYST"],
  },
  {
    label: "Customer Leads CRM",
    href: "/admin/leads",
    icon: Users,
    roles: ["SUPER_ADMIN", "SALES_MANAGER", "ANALYST"],
  },
  {
    label: "Blog & Publishing",
    href: "/admin/blog",
    icon: FileText,
    roles: ["SUPER_ADMIN", "CONTENT_EDITOR"],
  },
  {
    label: "Website Content",
    href: "/admin/content",
    icon: Sliders,
    roles: ["SUPER_ADMIN", "CONTENT_EDITOR"],
  },
  {
    label: "Business Divisions",
    href: "/admin/divisions",
    icon: Building2,
    roles: ["SUPER_ADMIN"],
  },
  {
    label: "Users & Audit Logs",
    href: "/admin/settings",
    icon: Settings,
    roles: ["SUPER_ADMIN"],
  },
] as const;

export function AdminShell({ admin, children }: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    await fetch("/api/admin/auth/logout", { method: "POST" }).catch(() => null);
    router.push("/admin/login");
    router.refresh();
  }

  const visibleNav = NAV_ITEMS.filter((item) =>
    (item.roles as readonly string[]).includes(admin.role)
  );

  return (
    <div className="min-h-screen bg-ivory-50 flex flex-col lg:flex-row">
      {/* Mobile Top Bar */}
      <div className="flex items-center justify-between bg-navy-950 px-4 py-3 text-white lg:hidden border-b border-gold-500/30">
        <BrandLogo variant="dark" />
        <button
          type="button"
          onClick={() => setSidebarOpen((prev) => !prev)}
          aria-label="Toggle admin sidebar"
          className="rounded-sm border border-gold-500/30 p-2 text-gold-300"
        >
          {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "block" : "hidden"
        } w-full shrink-0 bg-navy-950 text-ivory-100 lg:flex lg:w-72 lg:flex-col border-r border-gold-500/25`}
      >
        <div className="hidden lg:block p-6 border-b border-white/10">
          <BrandLogo variant="dark" />
          <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-400">
            Executive Admin Portal
          </p>
        </div>

        <nav className="flex-1 space-y-1 p-4" aria-label="Admin navigation">
          {visibleNav.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname?.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-sm px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-gold-500 text-navy-950 font-semibold"
                    : "text-ivory-100/80 hover:bg-navy-800 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-4 space-y-3">
          <div className="rounded-sm bg-navy-900 p-3 text-xs">
            <p className="font-semibold text-white truncate">{admin.fullName}</p>
            <p className="text-ivory-100/65 truncate">{admin.email}</p>
            <span className="mt-1.5 inline-block rounded-sm border border-gold-500/40 bg-navy-950 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold-300">
              {admin.role.replace("_", " ")}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-sm border border-white/15 px-3 py-2 text-xs font-medium text-ivory-100 hover:bg-navy-800"
            >
              <span>Public Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              disabled={loggingOut}
              onClick={handleLogout}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-sm border border-red-500/40 bg-red-950/40 px-3 py-2 text-xs font-medium text-red-200 hover:bg-red-900/50"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Workspace */}
      <div className="flex-1 p-5 sm:p-8 lg:p-10 overflow-x-auto">{children}</div>
    </div>
  );
}
