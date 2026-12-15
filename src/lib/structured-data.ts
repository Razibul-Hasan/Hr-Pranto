import { DESCRIPTION, LAST_UPDATED, siteUrl, TITLE } from "@/lib/site";

/**
 * Tells Google this page is the profile of one person (schema.org ProfilePage + Person).
 * Only facts that are also visible on the page belong here.
 */
export const profileJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: "Mohshin Imam Pranto",
      inLanguage: "en",
      publisher: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profile`,
      url: `${siteUrl}/`,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en",
      dateModified: `${LAST_UPDATED}T00:00:00+06:00`,
      isPartOf: { "@id": `${siteUrl}/#website` },
      mainEntity: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Mohshin Imam Pranto",
      alternateName: "M.I. Pranto",
      url: `${siteUrl}/`,
      image: [`${siteUrl}/pranto-desk.webp`, `${siteUrl}/pranto-hero.webp`],
      jobTitle: "HR Generalist, People & Culture",
      description: DESCRIPTION,
      worksFor: { "@type": "Organization", name: "WPXPO" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Stamford University Bangladesh" },
      address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
      email: "mailto:mohshinimampranto@gmail.com",
      telephone: "+8801622710529",
      nationality: { "@type": "Country", name: "Bangladesh" },
      knowsAbout: [
        "Human resource management",
        "Recruitment",
        "Onboarding",
        "Attendance and leave management",
        "Payroll and tax compliance",
        "KPI tracking",
        "HR policy and SOP development",
        "Bangladesh Labour Law",
        "ISO QMS and EMS",
      ],
      sameAs: ["https://www.linkedin.com/in/mohshin-imam-pranto"],
    },
  ],
};
