// =============================================
// Template Configuration
// =============================================
// This is the central configuration file for the admin panel template.
// Update these values to customize the template for your project.

export const templateConfig = {
  // ── App Info ──────────────────────────────────────────
  appName: process.env.NEXT_PUBLIC_APP_NAME || "Admin Panel",
  appDescription: "Next.js Admin Panel Template",
  appVersion: "v1.0.0",

  // ── Logo Paths (relative to /public) ─────────────────
  logos: {
    desktop: "/desktop-logo.svg",
    mobile: "/mobile-logo.svg",
    auth: "/auth-logo.svg",
    tabIcon: "/images/tab-logo.png",
  },

  // ── Auth Page ────────────────────────────────────────
  auth: {
    gradient:
      "linear-gradient(180deg, var(--brand-primary) 0%, var(--brand-primary-hover) 50%, var(--brand-primary-light) 100%)",
    tagline:
      '"Every great product starts with a great admin panel."',
    attribution: "FROM DEVELOPER TEAM",
  },

  // ── Session & Storage ────────────────────────────────
  sessionCookieName: "admin-template-session",
  storageKeyPrefix: "admin-template",
} as const;
