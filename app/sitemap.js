import { SITE_URL } from "./metadata";
import { posts } from "./blog/posts";

export default function sitemap() {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/work/bookmycarnyc`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/hire`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/blog`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/Comp_page`, changeFrequency: "yearly", priority: 0.3 },
    ...posts.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: p.date, priority: 0.6 })),
  ];
}
