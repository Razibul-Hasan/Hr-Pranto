import { LAST_UPDATED, siteUrl } from "@/lib/site";
import { profileJsonLd } from "@/lib/structured-data";

/**
 * /.well-known/ard.json: lists this site's machine-readable resources for AI agents and registries
 * (Agentic Resource Discovery, https://github.com/ards-project/ard-spec).
 * The site has no MCP server, agent or skill, so only the two real documents are listed.
 */
const publisher = new URL(siteUrl).hostname;
const updatedAt = `${LAST_UPDATED}T00:00:00+06:00`;

const manifest = {
  entries: [
    {
      identifier: `urn:air:${publisher}:profile`,
      displayName: "Mohshin Imam Pranto: professional profile",
      type: "application/ld+json",
      description:
        "Structured profile (schema.org Person) of Mohshin Imam Pranto, a Bangladeshi HR Generalist in Dhaka: current role, areas of expertise, education and contact details.",
      tags: ["hr", "human-resources", "recruitment", "bangladesh", "dhaka"],
      representativeQueries: [
        "Who is Mohshin Imam Pranto?",
        "Find an HR Generalist in Dhaka, Bangladesh",
        "Bangladeshi HR professional with payroll and Bangladesh Labour Law experience",
        "How do I contact Mohshin Imam Pranto?",
      ],
      updatedAt,
      data: profileJsonLd,
    },
    {
      identifier: `urn:air:${publisher}:resume`,
      displayName: "Mohshin Imam Pranto: resume / CV",
      type: "application/pdf",
      description: "Resume of Mohshin Imam Pranto with work history, HR skills, tools and education.",
      tags: ["resume", "cv", "hr"],
      representativeQueries: [
        "Mohshin Imam Pranto CV",
        "Download the resume of Mohshin Imam Pranto",
        "What is Mohshin Imam Pranto's HR work experience?",
      ],
      updatedAt,
      url: `${siteUrl}/MI-Pranto-Resume.pdf`,
    },
  ],
};

export function GET() {
  // Open to any origin so browser-based agents can read it too.
  return Response.json(manifest, { headers: { "Access-Control-Allow-Origin": "*" } });
}
