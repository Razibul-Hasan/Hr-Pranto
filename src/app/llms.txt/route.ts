import { DESCRIPTION, LAST_UPDATED, siteUrl } from "@/lib/site";

/**
 * /llms.txt: a plain summary of this site for AI assistants (format: https://llmstxt.org).
 * The format allows headings only for the link lists at the end, so the facts use bold labels.
 * Keep it in step with page.tsx: only facts that are also visible on the page belong here.
 */
const text = `# Mohshin Imam Pranto

> ${DESCRIPTION}

This is the personal portfolio of Mohshin Imam Pranto (M.I. Pranto), HR Generalist, People & Culture at WPXPO in Dhaka, Bangladesh. Open to HR Generalist, HR Operations and People & Culture roles. Last updated ${LAST_UPDATED}.

**Results in the current role (WPXPO)**

- Manages end-to-end HR for 38 employees, with 7 hires as recruiter
- Late attendance cut from about 40% to 10%
- Helped lift marketing target achievement from about 70% to 80–85%
- KPI-based performance monitoring across 5–6 departments
- 6 HR policies and SOPs developed or revised, and 10+ HR forms and templates

**Experience**

- HR Generalist, People & Culture, WPXPO (Feb 2026 – Present)
- Executive, HR & Admin, Fitment Craft (Feb 2025 – Feb 2026): supported 150+ corporate and factory employees, around 20 hires, ISO-based QMS and EMS support
- Management Trainee Officer, Daffodil Family (Jan 2024 – Jan 2025)
- HR Intern, Real Capita Group (Feb – Jun 2023)
- Radio Jockey, Jago FM 94.4 (2017 – 2019)

**HR skills**

- Recruitment and onboarding
- Attendance and leave management
- Performance and KPI coordination
- Employee engagement and training
- HR policies and SOPs
- Bangladesh Labour Law and workplace compliance
- Payroll support and Bangladesh income tax basics
- Canva design, communication and public speaking

**Tools**

- HR and ERP: Rysenova HRIS, Odoo HRMS/ERP, Trackabi, Nifty
- Office and data: Microsoft 365, Excel, Google Workspace, Google Sheets
- AI and productivity: ChatGPT, Claude, Gemini, Canva, Gamma

**Education**

- BBA in Human Resource Management, Stamford University Bangladesh (2018–23)
- ACCA Foundation, Chartered University College (2016–17)
- HSC, Commerce, Ideal Commerce College (2013–15)
- SSC, Commerce, N.M High School (2011–13)

**Contact**

- Email: mohshinimampranto@gmail.com
- Phone: +880 1622 710529
- Location: Mohammadpur, Dhaka, Bangladesh

## Portfolio

- [Home](${siteUrl}/): The full portfolio on one page
- [About](${siteUrl}/#about): Background and areas of focus
- [Impact](${siteUrl}/#impact): Measured results from the current role
- [Experience](${siteUrl}/#experience): Career path, from HR intern to HR Generalist
- [Skills](${siteUrl}/#skills): Ten areas of HR work
- [Contact](${siteUrl}/#contact): Email, phone, LinkedIn and location

## Documents and profiles

- [Resume / CV](${siteUrl}/MI-Pranto-Resume.pdf): PDF
- [LinkedIn](https://www.linkedin.com/in/mohshin-imam-pranto): Professional profile

## Optional

- [Sitemap](${siteUrl}/sitemap): Every page and section in one list
`;

export function GET() {
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
