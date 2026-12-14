// Set NEXT_PUBLIC_SITE_URL to the final domain; on Netlify (URL) and Vercel the site URL is picked up automatically.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.URL ?? // Netlify: the primary site URL
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
