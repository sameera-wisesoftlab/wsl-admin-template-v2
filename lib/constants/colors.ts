// =============================================
// Brand Color Constants
// =============================================
// Change these values to update the brand color throughout the entire template.
// All components import colors from this single file.

export const BRAND_COLORS = {
  /** Primary brand color (e.g., buttons, accents, links) */
  primary: "#E60076",

  /** Hover state for primary brand color */
  primaryHover: "#F6339A",

  /** Very light tint of brand color (e.g., hover backgrounds, subtle highlights) */
  primaryLight: "#FDF2F8",

  /** Medium tint of brand color (e.g., active backgrounds) */
  primaryMedium: "#FCE7F3",
} as const;

// ── CSS Custom Property Mapping ──────────────────────
// These CSS variable names are used in globals.css and Tailwind config.
// The variables are:
//   --brand-primary        → BRAND_COLORS.primary
//   --brand-primary-hover  → BRAND_COLORS.primaryHover
//   --brand-primary-light  → BRAND_COLORS.primaryLight
//   --brand-primary-medium → BRAND_COLORS.primaryMedium
