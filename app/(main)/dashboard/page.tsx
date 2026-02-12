"use client";

import React from "react";

import { LayoutDashboard, Sparkles, ArrowRight } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-6 pt-3 pl-4 pr-6 pb-6">
      {/* Header Section */}
      <div className="flex items-center justify-between gap-4">
        <h1 className="group cursor-default text-left font-sans text-2xl font-semibold leading-[38px] text-foreground">
          Welcome Back!{" "}
          <span className="wave-on-hover wave-once">
            👋
          </span>
        </h1>
      </div>

      {/* Welcome Card */}
      <div className="rounded-xl border border-border bg-card p-8 shadow-sm">
        <div className="flex flex-col items-center gap-6 text-center max-w-lg mx-auto">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--brand-primary-light)]">
            <LayoutDashboard className="h-8 w-8" style={{ color: "var(--brand-primary)" }} />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-semibold text-foreground">Your Admin Dashboard</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              This is your admin panel template. Start building your application by adding
              new modules, pages, and features. Use the sidebar to navigate between sections.
            </p>
          </div>
        </div>
      </div>

      {/* Quick Start Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="group rounded-lg border border-border bg-card p-5 shadow-sm transition-all hover:shadow-md hover:border-[var(--brand-primary-medium)]">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-950">
              <Sparkles className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-foreground">Add a Module</h3>
              <p className="text-xs text-muted-foreground">
                Create new pages under <code className="rounded bg-muted px-1 py-0.5 text-[11px]">app/(main)/</code> and add sidebar items.
              </p>
            </div>
          </div>
        </div>

        <div className="group rounded-lg border border-border bg-card p-5 shadow-sm transition-all hover:shadow-md hover:border-[var(--brand-primary-medium)]">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-50 dark:bg-purple-950">
              <ArrowRight className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-foreground">Customize Branding</h3>
              <p className="text-xs text-muted-foreground">
                Edit <code className="rounded bg-muted px-1 py-0.5 text-[11px]">lib/config/template.config.ts</code> and <code className="rounded bg-muted px-1 py-0.5 text-[11px]">lib/constants/colors.ts</code>.
              </p>
            </div>
          </div>
        </div>

        <div className="group rounded-lg border border-border bg-card p-5 shadow-sm transition-all hover:shadow-md hover:border-[var(--brand-primary-medium)]">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 dark:bg-emerald-950">
              <LayoutDashboard className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-foreground">Connect Your API</h3>
              <p className="text-xs text-muted-foreground">
                Set <code className="rounded bg-muted px-1 py-0.5 text-[11px]">NEXT_PUBLIC_API_BASE_URL</code> in your <code className="rounded bg-muted px-1 py-0.5 text-[11px]">.env.local</code>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
