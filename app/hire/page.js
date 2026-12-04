import Link from "next/link";
import Article from "@/components/Article";

export const metadata = {
  title: "Hire me — Full Stack Developer available now",
  description:
    "Hire Sameer Negi, a Full Stack Developer (Next.js, React, Node.js) from India. Open to full-time roles (remote, hybrid or on-site, willing to relocate) and freelance projects. Notice period: immediate to 15 days.",
  alternates: { canonical: "/hire" },
};

const facts = [
  ["Availability", "Immediate to 15 days notice"],
  ["Work setup", "Remote, hybrid or on-site; open to relocating anywhere in India"],
  ["Location", "Dehradun, India · IST (UTC+5:30)"],
  ["Also open to", "Freelance and contract projects, international remote roles"],
];

const roles = [
  ["Full Stack Developer / Software Engineer", "Next.js, React, Node.js, TypeScript, MongoDB or PostgreSQL"],
  ["Frontend Developer", "React and Next.js apps, Tailwind CSS, fast and accessible UIs"],
  ["Backend Developer", "Node.js and Express APIs, databases, payments, scheduled jobs"],
];

const services = [
  ["Business websites", "Fast, SEO-ready sites built with Next.js, like the 94-page BookMyCarNYC site."],
  ["Web apps & dashboards", "Booking systems, admin panels, CRMs and internal tools."],
  ["Payments & integrations", "Stripe checkout and webhooks, email and SMS, AI features with the OpenAI or Claude API."],
];

const proof = [
  ["/work/bookmycarnyc", "Built a live booking platform end to end", "Case study"],
  ["/#experience", "SDE1 at Famous Drive, plus 3 earlier roles", "Experience"],
  ["/#stats", "560+ LeetCode problems solved", "Coding stats"],
  ["/blog", "Write-ups of real problems I solved", "Blog"],
];

const btn = "inline-flex items-center rounded-md px-4 py-2 text-sm font-semibold transition-colors";

export default function Hire() {
  return (
    <Article
      eyebrow="Open to work"
      title="Let's work together"
      intro="I'm a Full Stack Developer currently working as an SDE1, looking for my next full-time role or freelance project. Here's everything you need to decide quickly."
    >
      <div className="flex flex-wrap gap-3 !mt-6">
        <a href="mailto:negisameer72@gmail.com?subject=Opportunity%20for%20Sameer" className={`${btn} bg-green-600 hover:bg-green-700 text-white`}>
          Email me
        </a>
        <a href="https://wa.me/919058420228" target="_blank" rel="noopener noreferrer" className={`${btn} border border-gray-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800`}>
          WhatsApp
        </a>
        <a href="/pdfs/Sameer_Negi_Resume_2026.pdf" download className={`${btn} border border-gray-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800`}>
          Download resume
        </a>
      </div>

      <dl className="border border-gray-300 dark:border-neutral-800 rounded-md divide-y divide-gray-300 dark:divide-neutral-800 !mt-8">
        {facts.map(([k, v]) => (
          <div key={k} className="grid md:grid-cols-[160px_1fr] gap-1 p-3">
            <dt className="font-mono text-sm text-gray-500">{k}</dt>
            <dd className="font-medium">{v}</dd>
          </div>
        ))}
      </dl>

      <h2>Roles I&apos;m looking for</h2>
      <ul>
        {roles.map(([r, d]) => (
          <li key={r}><b>{r}</b> — {d}</li>
        ))}
      </ul>

      <h2>Freelance: what I can build for you</h2>
      <div className="grid md:grid-cols-3 gap-3">
        {services.map(([t, d]) => (
          <div key={t} className="border border-gray-300 dark:border-neutral-800 rounded-md p-4">
            <h3 className="!mt-0 font-semibold">{t}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{d}</p>
          </div>
        ))}
      </div>

      <h2>Proof</h2>
      <ul className="!list-none !pl-0 divide-y divide-gray-300 dark:divide-neutral-800 border-y border-gray-300 dark:border-neutral-800">
        {proof.map(([href, text, label]) => (
          <li key={href} className="!mt-0">
            <Link href={href} className="!no-underline !text-inherit flex items-center justify-between gap-4 py-3 group">
              <span>{text}</span>
              <span className="font-mono text-sm text-green-600 dark:text-green-400 group-hover:underline shrink-0">{label} →</span>
            </Link>
          </li>
        ))}
      </ul>

      <h2>How I work</h2>
      <ul>
        <li>I own features end to end: database, API, UI, tests and deployment.</li>
        <li>I write things down: clear pull requests, docs and short updates.</li>
        <li>I check my work with automated tests before it reaches users.</li>
      </ul>

      <p className="!mt-10">
        Prefer a form? <Link href="/#contact">Send me a message</Link> and I&apos;ll get back to you.
      </p>
    </Article>
  );
}
