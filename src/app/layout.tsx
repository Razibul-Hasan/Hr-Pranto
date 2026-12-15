import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import Analytics from "@/components/Analytics";
import { DESCRIPTION, siteUrl, TITLE } from "@/lib/site";
import "./globals.css";

// Both are variable fonts: leaving out `weight` loads one file per family instead of one per weight.
const sora = Sora({ variable: "--sora", subsets: ["latin"] });
const inter = Inter({ variable: "--inter", subsets: ["latin"] });


export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: TITLE, template: "%s | Mohshin Imam Pranto" },
  description: DESCRIPTION,
  applicationName: "Mohshin Imam Pranto",
  // Google Search Console ownership: keep this in place, removing it un-verifies the site
  verification: { google: "TOytLibqiDp_paWNPD1rXJqXVOI15PoDN03_-VsiNXQ" },
  // Google ignores this tag; Bing and some smaller engines still read it.
  keywords: [
    "Mohshin Imam Pranto",
    "Pranto HR",
    "Bangladeshi HR",
    "HR Bangladesh",
    "HR professional in Bangladesh",
    "HR Generalist Dhaka",
    "HR operations",
    "recruitment",
    "payroll",
    "Bangladesh Labour Law",
  ],
  authors: [{ name: "Mohshin Imam Pranto" }],
  creator: "Mohshin Imam Pranto",
  // Page-specific tags (canonical, robots, link previews) live in each page.tsx on purpose: anything set
  // here is inherited by the 404 page too, which would tell Google to index it as a copy of the home page.
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#F7F6F2",
  width: "device-width",
  initialScale: 1,
};

// Runs before first paint, and only when the visitor has not asked for reduced motion:
// - `fx` hides scroll-reveal content so it can fade in (LandingFx). If the page script has not started
//   within 6s (`fx-live` missing), the class is removed again so content can never stay hidden.
// - `js-anim` + `is-loading` show the loading screen, once per browser session (reloads skip it),
//   on the home page only, and not for links straight to a section (/#skills),
//   with a hard 9s failsafe so a visitor can never get stuck behind it.
const gate = `try{var d=document.documentElement,k;if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('fx');setTimeout(function(){if(!d.classList.contains('fx-live'))d.classList.remove('fx')},6000);try{k=sessionStorage.getItem('mip-pl')}catch(e){}if(!k&&location.pathname==='/'&&!location.hash){d.classList.add('js-anim','is-loading');setTimeout(function(){d.classList.remove('is-loading');d.classList.add('preloader-timeout')},9000)}}}catch(e){}`;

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
        {children}
        <Analytics />
      </body>
    </html>
  );
}
