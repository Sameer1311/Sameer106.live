import Link from "next/link";
import Article, { Stats } from "@/components/Article";

export const metadata = {
  title: "Case study: BookMyCarNYC — building a ride-booking platform",
  description:
    "How I built BookMyCarNYC at Famous Drive: a Next.js, TypeScript, Supabase and Stripe platform with online booking, payments, a dispatch dashboard and 94 prerendered SEO pages.",
  alternates: { canonical: "/work/bookmycarnyc" },
  openGraph: { type: "article", url: "/work/bookmycarnyc" },
};

const stack = [
  ["Frontend", "Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS v4"],
  ["Backend", "Next.js route handlers, Zod validation, Vercel Cron jobs"],
  ["Data & auth", "Supabase (PostgreSQL + Auth), versioned SQL migrations"],
  ["Payments", "Stripe Payment Intents + webhooks"],
  ["Messaging", "Resend (email), inbound SMS, tracked links"],
  ["AI", "Claude API for the booking chat and parsing trip details"],
  ["Quality", "Playwright end-to-end tests, unit tests, screenshot diffing"],
];

export default function Page() {
  return (
    <Article
      eyebrow="Case study · Famous Drive · Aug 2026 – present"
      title="BookMyCarNYC: from a static site to a full booking platform"
      intro="A New York chauffeur company's website was 118 hand-edited HTML pages. I rebuilt it as a platform where customers book and pay online and the team dispatches rides from one dashboard."
    >
      <Stats
        items={[
          ["94", "SEO pages prerendered"],
          ["48", "API routes"],
          ["74", "database migrations"],
          ["600+", "commits since Aug 2026"],
        ]}
      />
      <p className="text-xs text-gray-500">
        Numbers are counted from the project repository in December 2026.{" "}
        <Link href="https://www.bookmycarnyc.com" target="_blank" className="underline">See it live →</Link>
      </p>

      <h2>The problem</h2>
      <p>
        Every page of the old site was a separate, hand-maintained HTML file, and the pages shared about 70% of their
        text, so one change meant editing many files. The business needed online booking, payments and a way to run
        dispatch, without losing the design the client already liked.
      </p>

      <h2>What I built</h2>
      <ul>
        <li><b>Marketing site:</b> 94 location and airport pages generated from one typed content model, with clean URLs and 301 redirects from every old <code>.html</code> address.</li>
        <li><b>Booking and payments:</b> live quotes, an online booking flow, Stripe payments (including extra charges after a ride), invoices and coupon codes.</li>
        <li><b>Customer accounts:</b> ride history, profile, ride tracking and rating after the trip.</li>
        <li><b>Dispatch dashboard:</b> a board of upcoming rides, chauffeur assignment, flight lookup for airport pickups, trip sheets, payments, calendar and payroll views.</li>
        <li><b>Automation:</b> scheduled jobs that check upcoming rides every 15 minutes, send follow-ups every 5 minutes and run a daily health check.</li>
      </ul>

      <h2>Stack</h2>
      <dl className="border border-gray-300 dark:border-neutral-800 rounded-md divide-y divide-gray-300 dark:divide-neutral-800">
        {stack.map(([k, v]) => (
          <div key={k} className="grid md:grid-cols-[140px_1fr] gap-1 p-3">
            <dt className="font-mono text-sm text-gray-500">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>

      <h2>Hard parts</h2>
      <h3>1. Rebuilding the site without changing a pixel</h3>
      <p>
        The client wanted the new site to look exactly like the old one. Instead of eyeballing it, I wrote a script that
        screenshots every old page and its new version at three screen widths and fails if anything moves. It caught
        problems I would never have seen by eye, such as Tailwind&apos;s default line height pushing headings down by a few
        pixels per element. I wrote up the full process in{" "}
        <Link href="/blog/pixel-perfect-nextjs-migration" className="underline">a blog post</Link>.
      </p>
      <h3>2. Migrating content safely</h3>
      <p>
        A parser reads the old HTML and splits each page into structured data. It never invents content, and anything
        it can&apos;t classify goes into a report, so nothing is silently dropped.
      </p>
      <h3>3. Money and permissions</h3>
      <p>
        Payments are confirmed through Stripe webhooks rather than trusting the browser. Every deploy runs
        authorization and pricing-integrity checks as part of the build, so a broken rate table or an open endpoint
        can&apos;t reach production.
      </p>

      <h2>What I learned</h2>
      <ul>
        <li>Measure instead of guessing: an automated visual diff found bugs that manual QA missed.</li>
        <li>Put safety checks in the build, not in a checklist people forget.</li>
        <li>Owning a product end to end means talking to the business as much as writing code.</li>
      </ul>
    </Article>
  );
}
