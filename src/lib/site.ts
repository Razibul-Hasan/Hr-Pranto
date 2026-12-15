// Set NEXT_PUBLIC_SITE_URL to the final domain; on Netlify (URL) and Vercel the site URL is picked up automatically.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.URL ?? // Netlify: the primary site URL
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

/** Date of the last real content change (YYYY-MM-DD). Shown on /sitemap and sent to search engines, so keep it honest. */
export const LAST_UPDATED = "2026-12-15";

/** Home page title in Google and in link previews. Name first (the main keyword); keep it under about 60 characters. */
export const TITLE = "Mohshin Imam Pranto | Bangladeshi HR Generalist in Dhaka";

/** Home page summary: the text Google usually shows under the title. Keep it under about 155 characters. */
export const DESCRIPTION =
  "Mohshin Imam Pranto is a Bangladeshi HR professional in Dhaka with 2.5+ years in recruitment, HR operations, payroll and KPIs. View experience and CV.";

/** For pages that belong in Google: index them, and allow full-length snippets and large photo previews. */
export const INDEXABLE = {
  index: true,
  follow: true,
  "max-image-preview": "large",
  "max-snippet": -1,
  "max-video-preview": -1,
} as const;
