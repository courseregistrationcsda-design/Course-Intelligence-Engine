"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  Briefcase,
  FileText,
  Sparkles,
  Users,
  Crosshair,
  Palette,
  TrendingUp,
  Layers,
  FileJson,
  ShieldCheck,
  Send,
  BookOpen,
  Archive,
  Settings,
  Menu,
  X,
} from "lucide-react";
import { APP_MODULES, MODULE_GROUPS } from "@/lib/domain/modules";
import { cn } from "@/lib/utils";

const MODULE_ICONS: Record<string, React.ComponentType<{ className?: string }>> =
  {
    dashboard: LayoutDashboard,
    "campaign-workspace": Briefcase,
    "course-document-intelligence": FileText,
    "course-interpretation": Sparkles,
    "audience-market-strategy": Users,
    "positioning-messaging": Crosshair,
    "creative-direction": Palette,
    "funnel-seo-strategy": TrendingUp,
    "three-scroll-strategy": Layers,
    "campaign-blueprint": FileJson,
    "approval-center": ShieldCheck,
    "studio-handoff": Send,
    "knowledge-base": BookOpen,
    "campaign-archive": Archive,
    "settings-integrations": Settings,
  };

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navContent = (
    <div className="flex h-full flex-col">
      <div className="border-b border-[#e7e5e0] px-5 py-5">
        <Link
          href="/"
          className="block space-y-1"
          onClick={() => setMobileOpen(false)}
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#244035]">
            Cordillera School of Digital Arts
          </p>
          <p className="font-editorial text-lg font-semibold leading-tight text-[#18181b]">
            Course Intelligence Engine
          </p>
        </Link>
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
        {MODULE_GROUPS.map((group) => {
          const items = APP_MODULES.filter((m) => m.group === group);
          return (
            <div key={group} className="space-y-1">
              <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#78716c]">
                {group}
              </p>
              {items.map((mod) => {
                const Icon = MODULE_ICONS[mod.id] ?? LayoutDashboard;
                const isActive =
                  mod.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(mod.href);
                return (
                  <Link
                    key={mod.id}
                    href={mod.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors",
                      isActive
                        ? "bg-[#244035] font-medium text-white shadow-xs"
                        : "text-[#44403c] hover:bg-[#f3f1ec] hover:text-[#18181b]"
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-4 w-4 shrink-0",
                        isActive ? "text-white" : "text-[#78716c]"
                      )}
                    />
                    <span className="truncate">{mod.shortName}</span>
                  </Link>
                );
              })}
            </div>
          );
        })}
      </nav>

      <div className="border-t border-[#e7e5e0] px-5 py-4 text-xs text-[#78716c]">
        <p className="font-medium text-[#44403c]">Phase 1: Foundation</p>
        <p className="mt-0.5">Hybrid Intelligence Mode</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#18181b]">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-[#e7e5e0] bg-white lg:block">
        {navContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/30"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-72 bg-white shadow-xl">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute right-3 top-4 rounded-md p-1.5 text-[#57534e] hover:bg-[#f3f1ec]"
              aria-label="Close navigation menu"
            >
              <X className="h-5 w-5" />
            </button>
            {navContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-h-screen flex-col lg:pl-64">
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-[#e7e5e0] bg-[#faf9f6]/90 px-4 backdrop-blur sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-md p-1.5 text-[#57534e] hover:bg-[#f3f1ec] lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2 text-xs font-medium text-[#244035]">
              <span className="h-2 w-2 rounded-full bg-[#244035]" />
              <span className="tracking-wide uppercase">
                Hybrid Intelligence Mode
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="rounded-full border border-[#e7e5e0] bg-white px-3 py-1 text-[11px] font-medium text-[#57534e]">
              15 Core Modules
            </span>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-8 lg:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}
