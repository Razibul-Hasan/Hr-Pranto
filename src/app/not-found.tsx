/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";

// Next.js adds "noindex" to this page by itself.
export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist on Mohshin Imam Pranto's website.",
};

export default function NotFound() {
  // Plain links on purpose: the home page runs its loading screen and scroll effects on a full page load.
  const home = "/", map = "/sitemap";
  return (
    <main className="wrap smap">
      <a className="logo" href={home}>
        <span className="logo-mark"><img src="/logo-mark.webp" width={123} height={192} alt="" /></span>Mohshin Imam Pranto
      </a>
      <h1>Page not found</h1>
      <p className="smap-intro">This link is broken or the page has moved. Everything on this site is one click away.</p>
      <div className="cta smap-cta">
        <a className="btn" href={home}>Go to the home page</a>
        <a className="btn ghost" href={map}>See the sitemap</a>
      </div>
    </main>
  );
}
