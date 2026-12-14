import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import { siteUrl } from "@/lib/site";
import "./globals.css";

// Both are variable fonts: leaving out `weight` loads one file per family instead of one per weight.
const sora = Sora({ variable: "--sora", subsets: ["latin"] });
const inter = Inter({ variable: "--inter", subsets: ["latin"] });

const TITLE = "Mohshin Imam Pranto | HR Generalist in Dhaka, Bangladesh";
const DESCRIPTION =
  "HR Generalist in Dhaka with 2.5+ years in recruitment, HR operations, payroll and tax compliance, KPI tracking and HR policy and SOP development. Currently at WPXPO.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: TITLE, template: "%s | Mohshin Imam Pranto" },
  description: DESCRIPTION,
  applicationName: "Mohshin Imam Pranto",
  keywords: [
    "Mohshin Imam Pranto",
    "HR Generalist",
    "HR Generalist Dhaka",
    "HR professional Bangladesh",
    "People & Culture",
    "recruitment",
    "onboarding",
    "payroll inputs",
    "KPI tracking",
    "HR policy",
    "SOP development",
    "ISO QMS EMS",
    "HR operations",
    "WPXPO",
  ],
  authors: [{ name: "Mohshin Imam Pranto" }],
  creator: "Mohshin Imam Pranto",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Mohshin Imam Pranto",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
    // 1200x630 (1.91:1) is the size Facebook, LinkedIn, WhatsApp, X and Slack all display best.
    images: [
      {
        // ?v= changes whenever the image does, so Facebook/LinkedIn/WhatsApp fetch the new one instead of a cached copy.
        url: "/og-image.jpg?v=2",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Mohshin Imam Pranto, HR Generalist at WPXPO in Dhaka: 150+ employees supported, 20+ hires, 6 HR policies and SOPs.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/og-image.jpg?v=2",
        width: 1200,
        height: 630,
        alt: "Mohshin Imam Pranto, HR Generalist at WPXPO in Dhaka.",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#F7F6F2",
  width: "device-width",
  initialScale: 1,
};

// Structured data so search engines understand who this page is about.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mohshin Imam Pranto",
  jobTitle: "HR Generalist, People & Culture",
  description: DESCRIPTION,
  worksFor: { "@type": "Organization", name: "WPXPO" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Stamford University Bangladesh" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dhaka",
    addressCountry: "BD",
  },
  email: "mailto:mohshinimampranto@gmail.com",
  telephone: "+8801622710529",
  knowsAbout: [
    "Recruitment",
    "Onboarding",
    "Payroll processing",
    "KPI tracking",
    "HR policy and SOP development",
    "ISO QMS and EMS",
  ],
  sameAs: ["https://www.linkedin.com/in/mohshin-imam-pranto"],
};

// Runs before first paint, and only when the visitor has not asked for reduced motion:
// - `fx` hides scroll-reveal content so it can fade in (LandingFx). If the page script has not started
//   within 6s (`fx-live` missing), the class is removed again so content can never stay hidden.
// - `js-anim` + `is-loading` show the loading screen, once per browser session (reloads skip it),
//   with a hard 9s failsafe so a visitor can never get stuck behind it.
const gate = `try{var d=document.documentElement,k;if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('fx');setTimeout(function(){if(!d.classList.contains('fx-live'))d.classList.remove('fx')},6000);try{k=sessionStorage.getItem('mip-pl')}catch(e){}if(!k){d.classList.add('js-anim','is-loading');setTimeout(function(){d.classList.remove('is-loading');d.classList.add('preloader-timeout')},9000)}}}catch(e){}`;

// Security extensions (Bitdefender TrafficLight and similar) stamp `bis_skin_checked` on every <div>
// before React hydrates, which React reports as a hydration mismatch. This runs first, strips only
// that marker as it appears, and stops watching after 9s so it never fights the extension for long.
// (suppressHydrationWarning only covers a single element, so it cannot handle this on its own.)
const extensionGuard = `try{var s=document.querySelectorAll('[bis_skin_checked]');for(var j=0;j<s.length;j++)s[j].removeAttribute('bis_skin_checked');var o=new MutationObserver(function(l){for(var i=0;i<l.length;i++){if(l[i].attributeName==='bis_skin_checked')l[i].target.removeAttribute('bis_skin_checked')}});o.observe(document,{attributes:true,subtree:true,attributeFilter:['bis_skin_checked']});setTimeout(function(){o.disconnect()},9000)}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      {/* Extensions (Grammarly, Bitdefender, etc.) inject attributes into <body> before React loads. */}
      <body suppressHydrationWarning>
        {/*
          These two tiny inline scripts live at the very top of <body>, not in <head>: extensions inject
          their own <script> tags at the start of <head>, which shifts React's position-based matching and
          triggers a hydration error. As the first body children they still run before anything paints.
        */}
        <script dangerouslySetInnerHTML={{ __html: extensionGuard }} />
        <script dangerouslySetInnerHTML={{ __html: gate }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
