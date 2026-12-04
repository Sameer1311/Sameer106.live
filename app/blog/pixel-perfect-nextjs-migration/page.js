import Link from "next/link";
import Article from "@/components/Article";
import { posts } from "../posts";

const post = posts.find((p) => p.slug === "pixel-perfect-nextjs-migration");

export const metadata = {
  title: post.title,
  description: post.description,
  alternates: { canonical: `/blog/${post.slug}` },
  openGraph: { type: "article", url: `/blog/${post.slug}`, publishedTime: post.date },
};

export default function Page() {
  return (
    <Article eyebrow={`Blog · ${post.date}`} title={post.title} intro={post.description}>
      <p>
        At <Link href="/work/bookmycarnyc" className="underline">Famous Drive</Link> I moved a chauffeur company&apos;s
        website from 118 hand-maintained HTML files to Next.js, React and Tailwind CSS. The one rule from the client:
        <b> the new site must look exactly like the old one</b>. Here is how I made &quot;exactly&quot; something a script
        checks instead of something I hope for.
      </p>

      <h2>1. Turn the HTML into data first</h2>
      <p>
        The pages shared about 70% of their text; the median page had only about 10 lines of its own. So instead of
        copying 118 files into 118 components, I wrote an extractor that parses each old page with a real HTML parser
        and splits it into a typed content model. The result was 94 pages rendered by two templates.
      </p>
      <p>The extractor follows two rules:</p>
      <ul>
        <li><b>It never invents content.</b> If something isn&apos;t in the source, it isn&apos;t on the page.</li>
        <li><b>It reports what it couldn&apos;t classify</b> into a separate file. A migration that doesn&apos;t say what it dropped hasn&apos;t been verified.</li>
      </ul>
      <p>
        The generated JSON is committed, so when the content changes, the diff on that one file <i>is</i> the content
        review.
      </p>

      <h2>2. Make &quot;identical&quot; a test</h2>
      <p>
        A parity script builds the app, screenshots every old page and its new version at three viewport widths, and
        fails with a diff image if any pixel moved. A second tool compares the box size and computed styles of matching
        elements, to answer <i>why</i> something drifted, not just <i>that</i> it did.
      </p>
      <p>The key habit: treat a parity failure as a bug in the change, never as a threshold to raise.</p>

      <h2>3. The four details that caused the drift</h2>
      <h3>Tailwind&apos;s default line-height</h3>
      <p>
        Tailwind&apos;s preflight sets <code>line-height: 1.5</code> on the page, and every element inherits it. The old
        site never set a line height, so its text rendered at the browser&apos;s <code>normal</code> (about 1.2). The
        difference is 1–2px per element, but it adds up: already 3px off by the first heading and growing down the
        page. Setting <code>line-height: normal</code> on <code>html</code> and <code>body</code> fixed the single biggest
        source of drift.
      </p>
      <pre><code>{`@layer base {
  html, body { line-height: normal; }
  p { max-width: 68ch; line-height: 1.7; }
}`}</code></pre>
      <h3>Rebuild the cascade, don&apos;t flatten it</h3>
      <p>
        The old CSS styled the bare <code>p</code> element and let blocks override it. Copying that rule into{" "}
        <code>@layer base</code> kept the small print at the right width (it rendered 294px too wide without it), and
        because Tailwind utilities beat <code>@layer base</code>, component overrides still win.
      </p>
      <h3>Keep the original fonts</h3>
      <p>
        <code>next/font</code> is great, but it writes its own <code>@font-face</code> rules and a size-adjusted fallback,
        which changes text metrics slightly. For a pixel-exact port, the original font files and declarations were
        copied byte for byte.
      </p>
      <h3>A plain img for the hero</h3>
      <p>
        <code>next/image</code> adds a wrapper element and its own sizing. The hero needed to stay a simple{" "}
        <code>aspect-ratio: 16/9; object-fit: cover</code> image, so it uses a plain <code>&lt;img&gt;</code>.
      </p>

      <h2>4. Don&apos;t lose SEO on the way</h2>
      <p>
        Old <code>/page.html</code> URLs became clean <code>/page</code> URLs, with a permanent 301 redirect from each
        old address, so no existing link breaks.
      </p>

      <h2>Takeaways</h2>
      <ul>
        <li>Separate content from templates before you migrate anything.</li>
        <li>Turn the requirement (&quot;looks the same&quot;) into an automated test.</li>
        <li>When a default fights you, write down why you overrode it, or someone will &quot;fix&quot; it back.</li>
      </ul>
    </Article>
  );
}
