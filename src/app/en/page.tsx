import type { Metadata } from "next";
import Link from "next/link";
import { identite } from "@/lib/identite";

export const metadata: Metadata = {
  title: "Mouhamadou Diouf | Full-stack Developer & AI Product Builder",
  description: "Full-stack developer based in Dakar, Senegal (UTC+0). Production web applications, PostgreSQL and AI-enabled products. Open to remote and Dakar-based roles.",
  alternates: { canonical: "/en" },
  openGraph: {
    title: "Mouhamadou Diouf | Full-stack Developer & AI Product Builder",
    description: "Production web applications, data and AI-enabled products. Dakar, UTC+0.",
    locale: "en_US",
  },
};

const cv = "/CV-Mouhamadou-Diouf.pdf";
const email = `mailto:${identite.email}?subject=Software%20engineering%20opportunity`;
const primary = "inline-flex min-h-11 items-center justify-center rounded-lg bg-accent px-4 py-2 font-semibold text-background focus-visible:outline-2";
const secondary = "inline-flex min-h-11 items-center justify-center rounded-lg border border-hairline px-4 py-2 font-semibold";
const textLink = "font-semibold text-accent underline underline-offset-4";
const panel = "rounded-2xl border border-hairline p-5 sm:p-7";

export default function RecruiterPage() {
  return (
    <main lang="en" className="mx-auto w-full max-w-5xl px-4 pb-16 pt-6 sm:px-8 sm:pt-10">
      <a href="#selected-work" className="sr-only focus:not-sr-only">Skip to selected work</a>
      <nav className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-5" aria-label="Recruiter navigation">
        <Link href="/" lang="fr" className={textLink}>← Portfolio français</Link>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <a href="#selected-work" className={textLink}>Work</a>
          <a href="#experience" className={textLink}>Experience</a>
          <a href={email} className={textLink}>Contact</a>
        </div>
      </nav>

      <header className="py-12 sm:py-16">
        <p className="mb-4 text-sm font-semibold tracking-wide text-muted">DAKAR, SENEGAL · UTC+0 · OPEN TO REMOTE ROLES</p>
        <h1 className="max-w-3xl text-4xl leading-tight font-semibold sm:text-6xl">Mouhamadou Diouf<span className="mt-3 block text-2xl text-accent sm:text-4xl">Full-stack developer & AI product builder</span></h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">I build and deploy full-stack web applications, with a focus on SaaS, relational databases and practical AI integration. I am pursuing a master's in Data Science and AI and working as a Product Owner at Auryntix.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={email} className={primary}>Contact me about a role</a>
          <a href={cv} className={secondary} lang="en">Download current CV (French PDF)</a>
          <a href="https://github.com/LeM2003" className={secondary}>GitHub</a>
          <a href="https://www.linkedin.com/in/mouhamadoudiouf" className={secondary}>LinkedIn</a>
        </div>
        <p className="mt-4 text-sm text-muted">Interested in full-stack engineering, AI-enabled product development and junior data roles.</p>
      </header>

      <section id="selected-work" className="scroll-mt-6 border-t border-hairline py-10" aria-labelledby="work-title">
        <p className="mb-2 text-sm font-semibold tracking-wide text-muted">SELECTED WORK</p>
        <h2 id="work-title" className="mb-6 text-3xl font-semibold">What I have built</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <article className={panel}>
            <p className="text-sm font-semibold text-accent">Founder & developer · Production SaaS</p>
            <h3 className="my-2 text-2xl font-semibold">Liggeyo Campus</h3>
            <p className="leading-relaxed text-muted">Multi-tenant learning platform with course content, videos, quizzes, certificates and mobile-money payment workflows. Trainers verify payment before granting paid access.</p>
            <p className="mt-4 text-sm font-semibold">Next.js · React · TypeScript · PostgreSQL · Supabase</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed">
              <li>Designed separate learning spaces for trainers, with database-level access controls.</li>
              <li>Built the course and enrollment flow around local payment methods, Wave and Orange Money.</li>
              <li>Uses automated tests and CI; implementation details in the case study.</li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-4"><a href="https://liggeyo.com" className={textLink}>Live product</a><Link href="/projects/liggeyo" className={textLink}>Case study (FR)</Link></div>
          </article>
          <article className={panel}>
            <p className="text-sm font-semibold text-accent">Developer · Team project</p>
            <h3 className="my-2 text-2xl font-semibold">NDIMBEUL</h3>
            <p className="leading-relaxed text-muted">A platform for reselling products without holding inventory in Senegal. The team built a shared catalogue, order workflow and cash-on-delivery model. I contribute as a developer, not as the sole owner.</p>
            <div className="mt-5 flex flex-wrap gap-4"><a href="https://ndimbeul.app" className={textLink}>Live product</a><Link href="/projects/ndimbeul" className={textLink}>Case study (FR)</Link></div>
          </article>
          <article className={panel}>
            <p className="text-sm font-semibold text-accent">Open source · Interactive calculator</p>
            <h3 className="my-2 text-2xl font-semibold">ImportManager SN</h3>
            <p className="leading-relaxed text-muted">Calculates estimated import costs and margins from exchange rates, shipping and customs inputs.</p>
            <div className="mt-5 flex flex-wrap gap-4"><Link href="/#essayer" className={textLink}>Try the calculator</Link><a href="https://github.com/LeM2003/importmanager-sn" className={textLink}>Source code</a></div>
          </article>
          <article className={panel}>
            <p className="text-sm font-semibold text-accent">AI · Learning & experimentation</p>
            <h3 className="my-2 text-2xl font-semibold">SénéCare AI & retrieval demo</h3>
            <p className="leading-relaxed text-muted">Our SénéCare AI team placed second out of nine teams at the GalsenAI × UMEF Tech Community ML bootcamp. The separate retrieval demo illustrates the mechanics of nearest-neighbor search over a small corpus; it is a deterministic educational demo, not a production generative model.</p>
            <div className="mt-5 flex flex-wrap gap-4"><a href="https://lnkd.in/p/egf2ctnv" className={textLink}>Bootcamp post</a><Link href="/lab/rag" className={textLink}>Retrieval demo (FR)</Link></div>
          </article>
        </div>
        <p className="mt-5 text-sm text-muted">Additional public code: <a href="https://github.com/LeM2003/MuslimApp" className={textLink}>MuslimApp</a>. <Link href="/projects/daba-email-assistant" className={textLink}>DABA email assistant</Link> is a separate team collaboration.</p>
      </section>

      <section id="experience" className="scroll-mt-6 border-t border-hairline py-10" aria-labelledby="experience-title">
        <h2 id="experience-title" className="mb-6 text-3xl font-semibold">Experience & education</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <article className={panel}><h3 className="mb-2 text-xl font-semibold">Product Owner · Auryntix</h3><p className="text-sm font-semibold text-muted">2026 – present · Dakar</p><p className="mt-3 leading-relaxed">Requirements, prioritization, delivery and web development. Projects include the agency website and a corporate website migration from WordPress to Next.js with role-based administration.</p><Link href="/projects/mce-senegal" className={`mt-4 inline-block ${textLink}`}>Migration case study (FR)</Link></article>
          <article className={panel}><h3 className="mb-2 text-xl font-semibold">Academic background</h3><ul className="space-y-3 leading-relaxed"><li>Master's in Data Science & AI, Swiss UMEF Dakar — in progress.</li><li>Undergraduate studies in Statistics and Decision Informatics, BEM Dakar.</li></ul><p className="mt-4 text-sm text-muted">French · Intermediate English</p></article>
        </div>
      </section>
      <section className="border-t border-hairline py-10" aria-labelledby="skills-title">
        <h2 id="skills-title" className="mb-4 text-3xl font-semibold">Technical skills</h2>
        <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
          <div><dt className="font-semibold">Web engineering</dt><dd className="text-muted">Next.js, React, TypeScript, Node.js, Tailwind CSS</dd></div>
          <div><dt className="font-semibold">Data</dt><dd className="text-muted">PostgreSQL, SQL, Supabase, Python, Power BI</dd></div>
          <div><dt className="font-semibold">AI-enabled applications</dt><dd className="text-muted">LLM integration, retrieval, automation</dd></div>
          <div><dt className="font-semibold">Delivery & quality</dt><dd className="text-muted">Git, GitHub Actions, Vitest, Sentry, Vercel</dd></div>
        </dl>
      </section>
      <footer className="border-t border-hairline pt-8"><h2 className="text-2xl font-semibold">Let’s discuss your engineering team.</h2><p className="my-3 text-muted">Dakar, Senegal · UTC+0 · Remote or on-site in Dakar</p><div className="flex flex-wrap gap-3"><a href={email} className={primary}>Email me</a><a href={cv} className={secondary}>Current CV · French PDF</a><Link href="/" lang="fr" className={secondary}>Portfolio français</Link></div></footer>
    </main>
  );
}
