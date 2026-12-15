import Script from "next/script";
import { siteUrl } from "@/lib/site";

/** Google Tag Manager container. It loads Google Analytics 4 (G-JX05SNR71T), which is set up inside the container. */
const GTM_ID = "GTM-TLM7FP3Z";

// Google's standard Tag Manager start code: records the start time, then loads the container.
const gtm = `window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';document.head.appendChild(s);`;

export default function Analytics() {
  // Only on the published site, so local previews never count as visits.
  if (siteUrl.startsWith("http://localhost")) return null;
  return <Script id="gtm" strategy="afterInteractive">{gtm}</Script>;
}
