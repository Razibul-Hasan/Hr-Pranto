/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { INDEXABLE, LAST_UPDATED } from "@/lib/site";

const TITLE = "Sitemap";
const DESCRIPTION = "Every page and section of Mohshin Imam Pranto's HR portfolio, in one list.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/sitemap" },
  robots: INDEXABLE,
  openGraph: {
    type: "website", url: "/sitemap", siteName: "Mohshin Imam Pranto", title: "Sitemap | Mohshin Imam Pranto", description: DESCRIPTION,
    images: [{ url: "/og-image.jpg?v=2", width: 1200, height: 630 }],
  },
};

type Item = { href: string; label: string; text: string; external?: boolean };

const GROUPS: { title: string; items: Item[] }[] = [
  {
    title: "Portfolio",
    items: [
      { href: "/", label: "Home", text: "Who I am and what I do" },
      { href: "/#about", label: "About", text: "Background and areas of focus" },
      { href: "/#impact", label: "Impact", text: "Measured results from my current role" },
      { href: "/#experience", label: "Experience", text: "Career path, from HR intern to HR Generalist" },
      { href: "/#skills", label: "Skills", text: "Ten areas I bring to an HR team" },
      { href: "/#contact", label: "Contact", text: "Email, phone, LinkedIn and location" },
    ],
  },
  {
    title: "Documents and profiles",
    items: [
      { href: "/MI-Pranto-Resume.pdf", label: "Resume / CV", text: "PDF, opens in a new tab", external: true },
      { href: "https://www.linkedin.com/in/mohshin-imam-pranto", label: "LinkedIn", text: "Opens in a new tab", external: true },
    ],
  },
  {
    title: "For search engines and AI",
    items: [
      { href: "/sitemap.xml", label: "XML sitemap", text: "The version Google and Bing read" },
      { href: "/robots.txt", label: "robots.txt", text: "Crawling rules: all bots are welcome" },
      { href: "/llms.txt", label: "llms.txt", text: "Plain-text summary for AI assistants" },
      { href: "/.well-known/ard.json", label: "ard.json", text: "Resource list for AI agents" },
    ],
  },
];

const updated = new Date(LAST_UPDATED).toLocaleDateString("en-GB", {
  day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
});

export default function SitemapPage() {
  // Plain links on purpose: the home page runs its loading screen and scroll effects on a full page load.
  const home = "/";
  return (
    <main className="wrap smap">
      <a className="logo" href={home}>
        <span className="logo-mark"><img src="/logo-mark.webp" width={123} height={192} alt="" /></span>Mohshin Imam Pranto
      </a>
      <h1>Sitemap</h1>
      <p className="smap-intro">Everything on this site, in one list. Last updated <time dateTime={LAST_UPDATED}>{updated}</time>.</p>
      {GROUPS.map(({ title, items }) => (
        <div className="smap-group" key={title}>
          <h2>{title}</h2>
          <ul>
            {items.map(({ href, label, text, external }) => (
              <li key={href}>
                <a href={href} {...(external ? { target: "_blank", rel: "noopener" } : {})}>{label}</a>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </main>
  );
}
