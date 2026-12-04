import Link from "next/link";
import Article from "@/components/Article";
import { posts } from "./posts";

export const metadata = {
  title: "Blog",
  description: "Notes from building production web apps with Next.js, React, Node.js and TypeScript.",
  alternates: { canonical: "/blog" },
};

export default function Blog() {
  return (
    <Article eyebrow="Blog" title="Notes from building things" intro="Write-ups of problems I solved at work and how.">
      <ul className="!list-none !pl-0 divide-y divide-gray-300 dark:divide-neutral-800 border-y border-gray-300 dark:border-neutral-800">
        {posts.map((p) => (
          <li key={p.slug} className="py-5">
            <Link href={`/blog/${p.slug}`} className="group block">
              <time className="font-mono text-xs text-gray-500" dateTime={p.date}>
                {new Date(p.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
              </time>
              <h2 className="!mt-1 !text-xl group-hover:underline">{p.title}</h2>
              <p className="text-gray-600 dark:text-gray-400 mt-1">{p.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </Article>
  );
}
