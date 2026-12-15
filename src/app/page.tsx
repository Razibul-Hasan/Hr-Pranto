/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import CvButton from "@/components/CvButton";
import LandingFx from "@/components/LandingFx";
import MobileNav from "@/components/MobileNav";
import Preloader from "@/components/Preloader";
import { NAV_LINKS } from "@/lib/nav";
import { DESCRIPTION, INDEXABLE, TITLE } from "@/lib/site";
import { profileJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  robots: INDEXABLE,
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

const RESUME = "/MI-Pranto-Resume.pdf";

const ic: Record<string, string> = {
  onb: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="11" r="2.5"/><path d="M5.5 17a3.5 3.5 0 0 1 7 0M15 9h3M15 13h3"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><circle cx="12" cy="15" r="2.5"/><path d="M12 14v1l.8.6"/>',
  law: '<path d="M12 3v18M7 21h10M5 7h14"/><path d="m5 7-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',
  des: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="m14 7 3 3"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6"/>',
  rec: '<circle cx="10" cy="8" r="4"/><path d="M3 20a7 7 0 0 1 14 0M17 11l2 2 4-4"/>',
  ops: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  perf: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  ld: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
  pay: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
};

const skills = [
  ["rec", "Recruitment expert", "Full hiring process"],
  ["onb", "Onboarding specialist", "Joining formalities, documents and induction"],
  ["cal", "Attendance and leave management expert", "Trackabi, late and hours analysis"],
  ["perf", "Performance and KPI coordination specialist", "Team targets and follow-up"],
  ["ld", "Employee engagement and training specialist", "Monthly programs"],
  ["ops", "HR policy and SOP expert", "Policies, forms and templates"],
  ["law", "Labor law and compliance specialist", "Bangladesh Labour Law and workplace compliance"],
  ["pay", "Payroll support specialist", "Pay slips, salary statements and Bangladesh income tax basics"],
  ["des", "Canva design expert", "About 8 years of experience"],
  ["mic", "Communication and public speaking expert", "Past RJ experience"],
];

const tools: [string, string[]][] = [
  ["HR & ERP systems", ["Rysenova HRIS", "Odoo HRMS/ERP", "Trackabi", "Nifty"]],
  ["Office & data", ["Microsoft 365", "Excel", "Google Workspace", "Google Sheets"]],
  ["AI & productivity", ["ChatGPT", "Claude", "Gemini", "Canva", "Gamma"]],
];

const edu: [string, string, string, boolean?][] = [
  ["2018–23", "BBA in Human Resource Management", "Stamford University Bangladesh", true],
  ["2016–17", "ACCA Foundation", "Chartered University College"],
  ["2013–15", "HSC, Commerce", "Ideal Commerce College"],
  ["2011–13", "SSC, Commerce", "N.M High School"],
];

const stats: [number, string][] = [
  [150, "employees supported, end-to-end HR"],
  [6, "HR policies & SOPs written or revised"],
  [10, "HR forms & templates built"],
  [20, "successful hires as recruiter"],
];


export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }} />
      <a className="skip" href="#main">Skip to content</a>
      <nav className="topnav" aria-label="Primary">
        <div className="wrap">
          <a className="logo" href="#top"><span className="logo-mark"><img src="/logo-mark.webp" width={123} height={192} alt="" /></span>Mohshin Imam Pranto</a>
          <ul className="nav-links">
            {NAV_LINKS.map(([href, label]) => (
              <li key={href}><a href={href}>{label}</a></li>
            ))}
          </ul>
          <a className="btn nav-cta" href="#contact">Let&apos;s talk</a>
          <MobileNav />
        </div>
      </nav>

      <main id="main">
      <header className="hero" id="top">
        <div className="wrap">
          <div className="hero-txt">
            <span className="status"><i aria-hidden="true"></i>HR Generalist at WPXPO · Dhaka, Bangladesh</span>
            <h1>Mohshin Imam <span>Pranto</span></h1>
            <p className="role">HR Operations <i>·</i> Recruitment <i>·</i> People &amp; Culture</p>
            <p className="sum">
              I&apos;m a Bangladeshi HR professional who builds HR systems people actually follow: clear policies, disciplined attendance, KPI-based
              performance and payroll that&apos;s compliant, across software, corporate and factory teams.
            </p>
            <div className="cta">
              <CvButton href={RESUME} />
              <a className="btn ghost" href="#experience">View experience</a>
            </div>
          </div>
          <div className="photo">
            <img src="/pranto-hero.webp" alt="Mohshin Imam Pranto, Bangladeshi HR Generalist, in a dark suit with arms crossed" width={640} height={951} fetchPriority="high" decoding="async" />
            <div className="chip c1">
              <i aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" /></svg></i>
              <div><b>2.5+ years</b><span>in HR operations</span></div>
            </div>
            <div className="chip c2">
              <i aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M10 10h4v4h-4zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" /></svg></i>
              <div><b>AI-centric</b><span>Tech-savvy HR professional</span></div>
            </div>
            <div className="chip c3">
              <i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 3v18h18" /><path d="m7 15 4-5 3 3 5-7" /></svg></i>
              <div><b>Analytical</b><span>Google Workspace &amp;<br />Microsoft 365 expert</span></div>
            </div>
          </div>
        </div>
      </header>

      <div className="band">
        <div className="wrap stats">
          {stats.map(([n, label]) => (
            <div key={label}>
              <b><span className="sr">{n}+</span><i data-n={n} aria-hidden="true">{n}</i><em aria-hidden="true">+</em></b>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>

      <section id="about">
        <div className="wrap about">
          <div className="frame rv">
            <img src="/pranto-desk.webp" alt="Mohshin Imam Pranto at his desk with a laptop" width={640} height={800} loading="lazy" decoding="async" />
            <div className="badge"><b>Your Business Growth Partner</b>“When your people grow, your business grows.”</div>
          </div>
          <div className="rv">
            <span className="tag">About</span>
            <h2>HR that runs like a <span className="glow">system</span>, and feels human</h2>
            <p>
              I&apos;m Mohshin Imam Pranto, a Bangladeshi HR Generalist with 2.5+ years across HR operations, recruitment, employee relations, performance
              management, payroll administration and compliance. Today I manage end-to-end HR for 38 employees at WPXPO;
              before that I supported a workforce of 150+ at Fitment Craft.
            </p>
            <p>
              My work is about making processes clear: policies and SOPs, attendance discipline, KPI-based performance
              monitoring and workforce development, grounded in Bangladesh Labour Law and payroll tax compliance, and
              aligned with what the business needs.
            </p>
            <div className="focus">
              <span>Bangladesh Labour Law</span><span>Payroll &amp; tax compliance</span><span>KPI monitoring</span>
              <span>ISO QMS &amp; EMS</span><span>HRIS / HRMS</span>
            </div>
          </div>
        </div>
      </section>

      <section className="impact" id="impact">
        <div className="wrap">
          <span className="tag">Impact</span>
          <h2>HR results, measured</h2>
          <p className="lead">A few outcomes from my current role at WPXPO.</p>
          <div className="imp">
            <div className="card rv">
              <h3>Late attendance down</h3>
              <div className="bars">
                <div className="bar"><span>Before</span><i><s data-w="40"></s></i><b>~40%</b></div>
                <div className="bar after"><span>After</span><i><s data-w="10"></s></i><b>10%</b></div>
              </div>
              <p>Structured attendance monitoring, reporting and disciplinary tracking.</p>
            </div>
            <div className="card rv">
              <h3>Marketing targets up</h3>
              <div className="bars">
                <div className="bar"><span>Before</span><i><s data-w="70"></s></i><b>~70%</b></div>
                <div className="bar after"><span>After</span><i><s data-w="85"></s></i><b>80–85%</b></div>
              </div>
              <p>Target tracking with cross-functional teams on SaaS and Shopify product growth.</p>
            </div>
            <div className="card rv">
              <h3>KPI monitoring</h3>
              <div className="big">5–6</div>
              <p>
                departments on weekly task planning, performance reporting and extra-work tracking, plus 1–2 training
                sessions a month with pre- and post-training assessments.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="experience">
        <div className="wrap">
          <span className="tag">Experience</span>
          <h2>My HR career path</h2>
          <p className="lead">From HR intern to running people operations end to end.</p>
          <div className="tl">
            <article className="job now rv">
              <div className="jh"><h3>HR Generalist, People &amp; Culture · <em>WPXPO</em></h3><span className="when">Feb 2026 – Present</span></div>
              <ul>
                <li>Manage end-to-end HR for <strong>38 employees</strong>: recruitment, onboarding, attendance, leave and records, with <strong>7 hires</strong> as recruiter.</li>
                <li>Developed and revised <strong>6 HR policies &amp; SOPs</strong> and <strong>10+ HR forms</strong> and templates.</li>
                <li>Cut late attendance from about <strong>40% to 10%</strong> through monitoring, reporting and disciplinary tracking.</li>
                <li>Run KPI-based performance monitoring across <strong>5–6 departments</strong>.</li>
                <li>Coordinate payroll and tax compliance: salary tax, incentives, VAT, TDS on rent and expenses, e-Challan and quarterly submissions.</li>
                <li>Coordinate 1–2 trainings monthly and helped lift marketing target achievement from about 70% to 80–85%.</li>
              </ul>
            </article>
            <article className="job rv">
              <div className="jh"><h3>Executive, HR &amp; Admin · <em>Fitment Craft</em></h3><span className="when">Feb 2025 – Feb 2026</span></div>
              <ul>
                <li>Supported HR operations for <strong>150+ employees</strong> across corporate and factory: recruitment, onboarding, payroll and attendance verification.</li>
                <li>Completed around <strong>20 hires</strong> as recruiter.</li>
                <li>Developed HR policies, SOPs and admin guidelines in line with Bangladesh Labour Law.</li>
                <li>Supported ISO-based <strong>QMS and EMS</strong> implementation across corporate and factory operations.</li>
                <li>Coordinated training, engagement initiatives and KPI-based performance evaluations.</li>
              </ul>
            </article>
            <article className="job rv">
              <div className="jh"><h3>Management Trainee Officer · <em>Daffodil Family</em></h3><span className="when">Jan 2024 – Jan 2025</span></div>
              <ul>
                <li>Assisted with salary-setting and compensation activities.</li>
                <li>Prepared admission, operational and management reports in Excel and Google Sheets.</li>
                <li>Maintained employee and student records and reporting data.</li>
              </ul>
            </article>
            <div className="minor">
              <article className="job rv">
                <div className="jh"><h3>HR Intern · <em>Real Capita Group</em></h3><span className="when">Feb – Jun 2023</span></div>
                <ul><li>HR documentation, employee files, notices, meeting minutes and data entry.</li><li>Assisted recruitment, HR reporting and performance monitoring.</li></ul>
              </article>
              <article className="job rv">
                <div className="jh"><h3>Radio Jockey · <em>Jago FM 94.4</em></h3><span className="when">2017 – 2019</span></div>
                <ul><li>Live on-air presentations and professional voiceovers.</li><li>Music direction and event operations support.</li></ul>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="impact" id="skills">
        <div className="wrap">
          <span className="tag">Core skills</span>
          <h2>HR skills I bring to your team</h2>
          <p className="lead">Ten areas of HR I work in, from hiring to payroll.</p>
          <div className="skills" id="sk">
            {skills.map(([icon, title, sub]) => (
              <div className="card sk rv" key={title}>
                <svg viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ic[icon] }} />
                <div><h3>{title}</h3><p>{sub}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap two">
          <div className="rv">
            <span className="tag">Tools</span>
            <h2>HR systems I work in</h2>
            <div className="tools" id="tools">
              {tools.map(([group, items]) => (
                <div key={group}>
                  <h3>{group}</h3>
                  <div className="pills">{items.map((x) => <span key={x}>{x}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="rv">
            <span className="tag">Education</span>
            <h2>Learning</h2>
            <div className="edu" id="edu">
              {edu.map(([years, title, school, top]) => (
                <div className={top ? "ed top" : "ed"} key={title}>
                  <span>{years}</span>
                  <div><b>{title}</b><small>{school}</small></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="wrap cgrid">
          <div className="rv">
            <span className="tag">Contact</span>
            <h2 className="cta-title">Let&apos;s build a better workplace.</h2>
            <p className="lead flush">Open to conversations about HR operations, recruitment and people &amp; culture roles.</p>
            <div className="cta-row">
              <a className="btn hire-btn" href="mailto:mohshinimampranto@gmail.com?subject=Hiring%20enquiry">
                Hire me
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </a>
              <CvButton href={RESUME} className="ghost" tone="dark" />
            </div>
          </div>
          <div className="card rv">
            <div className="ref">
              <img src="/pranto-avatar.webp" alt="Portrait of Mohshin Imam Pranto" width={84} height={84} loading="lazy" decoding="async" />
              <div>
                <h3>Mohshin Imam Pranto</h3>
                <p>HR Generalist · People &amp; Culture</p>
              </div>
            </div>
            <div className="refc"><p>Open to HR Generalist, HR Operations and People &amp; Culture roles.</p></div>
          </div>
          <div className="ways rv">
            <a className="way" href="mailto:mohshinimampranto@gmail.com">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
              <div><small>Email</small><b>mohshinimampranto@gmail.com</b></div>
            </a>
            <a className="way" href="tel:+8801622710529">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
              <div><small>Phone</small><b>+880 1622 710529</b></div>
            </a>
            <a className="way" href="https://www.linkedin.com/in/mohshin-imam-pranto" target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" /></svg>
              <div><small>LinkedIn</small><b>in/mohshin-imam-pranto</b></div>
            </a>
            <div className="way">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>
              <div><small>Location</small><b>Mohammadpur, Dhaka</b></div>
            </div>
          </div>
        </div>
      </section>

      </main>

      <footer>
        <div className="wrap ft">
          <div className="ft-brand">
            <a className="logo" href="#top"><span className="logo-mark"><img src="/logo-mark.webp" width={123} height={192} alt="" /></span>Mohshin Imam Pranto</a>
            <p>Bangladeshi HR Generalist building clear, fair and people-first HR systems for growing teams in Dhaka.</p>
            <span className="ft-open"><i aria-hidden="true"></i>Open to new opportunities</span>
          </div>
          <nav className="ft-col" aria-label="Footer">
            <h3>Explore</h3>
            <ul>
              {NAV_LINKS.map(([href, label]) => (
                <li key={href}><a href={href}>{label}</a></li>
              ))}
            </ul>
          </nav>
          <div className="ft-col">
            <h3>Get in touch</h3>
            <ul>
              <li><a href="mailto:mohshinimampranto@gmail.com">Email</a></li>
              <li><a href="tel:+8801622710529">+880 1622 710529</a></li>
              <li><a href="https://www.linkedin.com/in/mohshin-imam-pranto" target="_blank" rel="noopener">LinkedIn ↗</a></li>
              <li><a href={RESUME} target="_blank" rel="noopener" type="application/pdf">Resume / CV ↗</a></li>
            </ul>
          </div>
        </div>
        <div className="wrap ft-bar">
          <span>© 2026 Mohshin Imam Pranto. All rights reserved. <a href="/sitemap">Sitemap</a></span>
          <a className="totop" href="#top">
            Back to top
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
          </a>
        </div>
      </footer>

      <LandingFx />
      <Preloader />
    </>
  );
}
